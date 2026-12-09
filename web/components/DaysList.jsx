"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ChevronRight } from "lucide-react";
import { useStore, todayISO, fmtDate } from "@/lib/client";

export default function DaysList({ index }) {
  const [results] = useStore("results", {});
  const [read] = useStore("read", {});
  const [filter, setFilter] = useState("all");
  useEffect(() => { const el = document.getElementById("today-row"); if (el) el.scrollIntoView({ block: "center" }); }, []);
  const today = todayISO();
  let list = index;
  if (filter === "ready") list = index.filter(d => d.count);
  if (filter === "todo") list = index.filter(d => d.count && (!read[d.day] || !results[d.day]));
  if (filter === "weak") list = index.filter(d => results[d.day] && results[d.day].best / d.count < 0.7);
  const chip = d => { const r = results[d.day]; if (!r) return null; const p = r.best / d.count; return <span className={"chip " + (p >= .7 ? "ok" : p >= .5 ? "mid" : "bad")}>MCQ best {r.best}/{d.count}</span>; };
  return (
    <div>
      <h1>All days</h1>
      <p className="lede">Days 1–80 study, 81–98 practice, then the exam.</p>
      <div className="filters" role="group" aria-label="Filter days">
        {[["all", "All"], ["ready", "Ready"], ["todo", "Not finished"], ["weak", "Below 70%"]].map(([k, t]) =>
          <button key={k} aria-pressed={filter === k} onClick={() => setFilter(k)}>{t}</button>)}
      </div>
      <div className="list">
        {list.length ? list.map(d => (
          <Link key={d.day} id={d.date === today ? "today-row" : undefined} href={`/day/${d.day}/`} className={"row" + (d.count ? "" : " locked")}>
            <span className="daynum"><b>{d.day}</b><small>{fmtDate(d.date, { day: "numeric", month: "short" })}</small></span>
            <span className="tx"><b>{d.topic}</b>
              <span className="chips">
                {d.date === today && <span className="chip bad">Today</span>}
                {!d.count && <span className="chip">Coming soon</span>}
                {read[d.day] && <span className="chip ok">Notes read</span>}
                {chip(d)}
              </span></span>
            <ChevronRight className="go" size={20} />
          </Link>)) : <div className="empty">No days match this filter.</div>}
      </div>
    </div>
  );
}
