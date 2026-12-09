"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Play, GraduationCap, Timer } from "lucide-react";
import Quiz from "@/components/Quiz";
import { useStore, BASE, pad } from "@/lib/client";
export default function Mistakes() {
  const [results, setResults, ready] = useStore("results", {});
  const [settings, setSettings] = useStore("settings", { mode: "practice" });
  const [items, setItems] = useState(null);
  const [run, setRun] = useState(null);
  useEffect(() => {
    if (!ready) return;
    (async () => {
      const out = [];
      for (const d of Object.keys(results)) {
        const w = (results[d].wrong || []).filter(k => typeof k === "number"); if (!w.length) continue;
        try { const data = await (await fetch(`${BASE}/data/day${pad(d)}.json`)).json(); w.forEach(i => data.questions[i] && out.push({ key: `${d}:${i}`, day: +d, idx: i, q: data.questions[i] })); } catch {}
      }
      setItems(out);
    })();
  }, [ready]); // eslint-disable-line
  const mode = settings.mode || "practice";
  if (run) return <Quiz items={run} mode={mode} title="Mistakes" onExit={() => { setRun(null); location.reload(); }}
    onFinish={(res, round) => setResults(prev => { const p = { ...prev }; round.forEach(it => { if (!res.wrongKeys.includes(it.key) && p[it.day]) p[it.day] = { ...p[it.day], wrong: (p[it.day].wrong || []).filter(k => k !== it.idx) }; }); return p; })} />;
  return (<div>
    <Link className="back" href="/"><ChevronLeft size={18} />Today</Link>
    <h1>Fix my mistakes</h1>
    {items === null ? <div className="empty">Loading…</div> : items.length === 0 ? <div className="empty">No saved mistakes. Finish a full MCQ set first, and every wrong or skipped question lands here.</div> : <>
      <p className="lede">{items.length} questions from {new Set(items.map(i => i.day)).size} days. A question leaves this list once you answer it correctly.</p>
      <div className="modes" role="group" aria-label="Mode">
        <button aria-pressed={mode === "practice"} onClick={() => setSettings({ ...settings, mode: "practice" })}><b><GraduationCap size={18} />Practice</b><small>Answer shown after each question</small></button>
        <button aria-pressed={mode === "exam"} onClick={() => setSettings({ ...settings, mode: "exam" })}><b><Timer size={18} />Exam</b><small>Timed, result at the end</small></button>
      </div>
      <button className="btn" onClick={() => setRun(items.slice().sort(() => Math.random() - .5))}><Play size={18} />Start</button>
    </>}
  </div>);
}
