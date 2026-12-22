import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { format, isValid, parse, parseISO } from "date-fns";
import { ArrowLeft, ArrowRight, CalendarDays } from "lucide-react";
import type { DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { datePreset } from "./reporting-date-presets";

const DISPLAY = "MMM d, yyyy";

function readDate(text: string) {
  const typed = parse(text.trim(), DISPLAY, new Date());
  if (isValid(typed)) return typed;
  const iso = parseISO(text.trim());
  return isValid(iso) ? iso : undefined;
}

function DateField({ label, value, onCommit }: { label: string; value: Date | undefined; onCommit: (date: Date) => void }) {
  const shown = value ? format(value, DISPLAY) : "";
  const [text, setText] = useState(shown);
  useEffect(() => setText(shown), [shown]);
  const commit = () => {
    const date = readDate(text);
    if (date) onCommit(date);
    else setText(shown);
  };
  return (
    <label className="report-date-field">
      <CalendarDays aria-hidden="true" />
      <input type="text" aria-label={label} placeholder="Select date" value={text} onChange={e => setText(e.target.value)} onBlur={commit} onKeyDown={e => { if (e.key === "Enter") commit(); }} />
    </label>
  );
}

export function ReportingDateFilter() {
  const [host, setHost] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState("Days");
  const [selectedPreset, setSelectedPreset] = useState("Sample period");
  const [applied, setApplied] = useState<DateRange>({ from: new Date(2026, 8, 8), to: new Date(2026, 10, 24) });
  const [draft, setDraft] = useState<DateRange>(applied);
  const [month, setMonth] = useState(new Date(2026, 9, 1));
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const sync = () => setHost(document.getElementById("studio-date-filter"));
    sync();
    window.addEventListener("studio-render", sync);
    const media = window.matchMedia("(max-width: 700px)");
    const resize = () => setCompact(media.matches);
    resize();
    media.addEventListener("change", resize);
    return () => { window.removeEventListener("studio-render", sync); media.removeEventListener("change", resize); };
  }, []);
  if (!host) return null;
  const choose = (name: string) => {
    const range = datePreset(name, new Date());
    setDraft(range); setMonth(range.from); setSelectedPreset(name);
  };
  const updateDate = (key: "from" | "to", date: Date) => {
    setDraft(previous => ({ from: previous.from, to: previous.to, [key]: date }));
    setSelectedPreset("");
    setMonth(date);
  };
  const valid = !!draft.from && !!draft.to && draft.from <= draft.to;
  const label = applied.from && applied.to ? `${format(applied.from, "MMM d, yyyy")} – ${format(applied.to, "MMM d, yyyy")}` : "Select dates";
  const groups = [{ title: "Recent", items: ["Last week", "Last month", "Last 3 months", ...(tab === "Periods" ? ["Last year"] : [])] },
    { title: tab === "Days" ? "Upcoming" : "Current periods", items: tab === "Days" ? ["Next week", "Next month", "Next 3 months"] : ["Month to date (MTD)", "Quarter to date (QTD)", "Year to date (YTD)"] }];
  return createPortal(
    <Popover open={open} onOpenChange={value => { if(value) { setDraft(applied); setMonth(applied.from ?? new Date(2026, 9, 1)); } setOpen(value); }}>
      <PopoverTrigger asChild><Button variant="outline" className="report-date-trigger" aria-label={`Date range: ${label}`}><CalendarDays aria-hidden="true" />{label}</Button></PopoverTrigger>
      <PopoverContent align="end" sideOffset={10} className="report-date-popover pointer-events-auto" aria-label="Reporting date filter">
        <div className="report-date-layout">
          <aside className="report-presets">
            <div className="report-date-tabs" role="tablist" aria-label="Date selection mode">{["Days", "Periods"].map(name => <button type="button" role="tab" aria-selected={tab === name} key={name} onClick={() => setTab(name)}>{name}</button>)}</div>
            {groups.map(group => <div className="report-preset-group" key={group.title}><h3>{group.title}</h3>{group.items.map(name => <button type="button" key={name} aria-pressed={selectedPreset === name} onClick={() => choose(name)}>{name}</button>)}</div>)}
            <button type="button" className="report-sample-preset" aria-pressed={selectedPreset === "Sample period"} onClick={() => choose("Sample period")}>Sample period</button>
          </aside>
          <div className="report-date-main">
            <Calendar mode="range" selected={draft} onSelect={value => { setDraft(value ?? { from: undefined }); setSelectedPreset(""); }} month={month} onMonthChange={setMonth} numberOfMonths={compact ? 1 : 2} showOutsideDays components={{ Chevron: ({ orientation }) => orientation === "left" ? <ArrowLeft aria-hidden="true" /> : <ArrowRight aria-hidden="true" /> }} className="pointer-events-auto report-calendar" />
            <div className="report-date-footer">
              <div className="report-date-fields"><DateField label="Start date" value={draft.from} onCommit={date => updateDate("from", date)} /><span aria-hidden="true">–</span><DateField label="End date" value={draft.to} onCommit={date => updateDate("to", date)} /></div>
              <div className="report-date-actions"><Button variant="outline" className="report-date-cancel" onClick={() => { setDraft(applied); setOpen(false); }}>Cancel</Button><Button className="report-date-apply" disabled={!valid} onClick={() => {
                if (!draft.from || !draft.to || !valid) return;
                setApplied(draft); setOpen(false);
                window.dispatchEvent(new CustomEvent("studio-date-range", { detail: { from: format(draft.from, "yyyy-MM-dd"), to: format(draft.to, "yyyy-MM-dd") } }));
              }}>Apply</Button></div>
            </div>
            {!valid && <p className="report-date-validation">Choose a start and end date, with the end on or after the start.</p>}
            <p className="report-date-hint">Weekly sample data: Sep 8 – Nov 24, 2026. Dates outside this period may have no results.</p>
          </div>
        </div>
      </PopoverContent>
    </Popover>, host,
  );
}
