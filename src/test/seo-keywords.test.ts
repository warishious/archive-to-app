import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";

// Exercise the prototype's actual dashboard renderer without booting its host.
const engine = readFileSync("public/studio/engine.js", "utf8");
const dashboard = engine.slice(0, engine.indexOf("const ICONC="));

function keywords(clinic: string, branch: string) {
  const html = runInNewContext(
    `${dashboard}\nS.clinic=${JSON.stringify(clinic)}; S.br=${JSON.stringify(branch)}; vSEO();`,
    { brShare: () => 1, kcard: () => "" },
  ) as string;
  const root = document.createElement("div");
  root.innerHTML = html;
  return root.querySelector(".keyword-card")!;
}

describe("SEO keyword branch scope", () => {
  it.each([
    ["dt", "Downtown", "Westside"],
    ["ws", "Westside", "Downtown"],
  ])("shows only the selected %s branch", (branch, selected, other) => {
    const card = keywords("hd", branch);
    const rows = [...card.querySelectorAll("tbody tr")];
    expect(rows).toHaveLength(4);
    for (const row of rows) {
      expect(row.querySelector("td")?.textContent).toBe(selected);
      expect(row.textContent).not.toContain(other);
      expect(row.querySelector("th")?.textContent).toContain(selected.toLowerCase());
    }
  });

  it("asks for one branch instead of mixing locations in the combined view", () => {
    const card = keywords("hd", "all");
    expect(card.querySelector("table")).toBeNull();
    expect(card.textContent).toContain("Choose a single branch");
  });

  it("does not show a branch from another clinic", () => {
    expect(keywords("ms", "dt").querySelector("table")).toBeNull();
    const card = keywords("ms", "ms");
    expect(card.querySelectorAll("tbody tr")).toHaveLength(3);
    expect(card.querySelector("tbody td")?.textContent).toBe("Oakridge");
  });
});