import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { format } from "date-fns";
import { describe, expect, it } from "vitest";
import { datePreset } from "../studio/reporting-date-presets";
const engine = readFileSync("public/studio/engine.js", "utf8");
const prefix = engine.slice(0, engine.indexOf("const ICONC="));
function report(from: string, to: string) {
  return runInNewContext(`${prefix}\nS.dateFrom=${JSON.stringify(from)};S.dateTo=${JSON.stringify(to)};({indices:reportIndices(),visits:reportValues(BASE.clk),labels:reportLabels(),total:reportTotal(BASE.clk)});`);
}
describe("Reporting date ranges", () => {
  it("includes both endpoints of a custom range", () => {
    expect(report("2026-11-10", "2026-11-24")).toEqual({ indices: [9,10,11], visits: [340,352,348], labels: ["Nov 10","Nov 17","Nov 24"], total: 1040 });
  });
  it("supports a single observation without expanding the range", () => { expect(report("2026-11-17", "2026-11-17").visits).toEqual([352]); });
  it("returns no results outside the sample period", () => { expect(report("2026-12-01", "2026-12-31").indices).toEqual([]); });
  it("returns no results for a reversed range", () => { expect(report("2026-11-24", "2026-11-10").total).toBe(0); });
  const today = new Date(2026, 11, 22);
  it.each([
    ["Last week","2026-12-14","2026-12-20"], ["Last month","2026-11-01","2026-11-30"], ["Last 3 months","2026-09-01","2026-11-30"], ["Last year","2025-01-01","2025-12-31"],
    ["Next week","2026-12-28","2027-01-03"], ["Next month","2027-01-01","2027-01-31"], ["Next 3 months","2027-01-01","2027-03-31"],
    ["Month to date (MTD)","2026-12-01","2026-12-22"], ["Quarter to date (QTD)","2026-10-01","2026-12-22"], ["Year to date (YTD)","2026-01-01","2026-12-22"],
  ])("computes %s as the named calendar period", (name,from,to) => {
    const range=datePreset(name,today);expect(format(range.from,"yyyy-MM-dd")).toBe(from);expect(format(range.to,"yyyy-MM-dd")).toBe(to);
  });
  it("exports only observations in the applied range", () => {
    const start=engine.indexOf("function seoReportRows()");const end=engine.indexOf("function downloadSEOReport",start);
    const rows=runInNewContext(`${prefix}\n${engine.slice(start,end)}\nS.dateFrom="2026-11-10";S.dateTo="2026-11-24";seoReportRows();`,{brShare:()=>1});
    expect(rows).toHaveLength(4);expect(rows[1]).toEqual(["2026-11-10",340,9900,"3.43"]);expect(rows[3][0]).toBe("2026-11-24");
  });
});
