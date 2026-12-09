"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, Landmark, Brain, Cpu, Play, GraduationCap, Timer } from "lucide-react";
import Quiz from "@/components/Quiz";
import { useStore, BASE, pad } from "@/lib/client";

const SUBJECTS = [
  { id: "GK", name: "General Awareness", icon: Landmark, note: "25 marks in Paper I" },
  { id: "Reasoning", name: "General Reasoning", icon: Brain, note: "25 marks in Paper I" },
  { id: "Technical", name: "Technical", icon: Cpu, note: "50 marks in Paper I" },
];
const SIZES = [10, 25, 50, 0];

export default function Practice({ index }) {
  const [settings, setSettings] = useStore("settings", { mode: "practice" });
  const [all, setAll] = useState(null);
  const [subject, setSubject] = useState("GK");
  const [topic, setTopic] = useState("All");
  const [size, setSize] = useState(25);
  const [run, setRun] = useState(null);

  useEffect(() => {
    const s = new URLSearchParams(location.search).get("s"); if (s && SUBJECTS.some(x => x.id === s)) setSubject(s);
    (async () => {
      const out = [];
      try { const bank = await (await fetch(`${BASE}/data/gk-bank.json`)).json(); bank.questions.forEach((q, i) => out.push({ key: `bank:${i}`, q, topic: q.t })); } catch {}
      for (const d of index.filter(x => x.count)) {
        try { const data = await (await fetch(`${BASE}/data/day${pad(d.day)}.json`)).json();
          data.questions.forEach((q, i) => out.push({ key: `${d.day}:${i}`, q, day: d.day, topic: q.s === "GK" ? "From daily sets" : q.s === "Reasoning" ? (d.reasoning || "Mixed") : d.topic.split(":")[0] })); } catch {}
      }
      setAll(out);
    })();
  }, [index]);

  const mode = settings.mode || "practice";
  if (run) return <Quiz items={run} mode={mode} title={SUBJECTS.find(s => s.id === subject).name} onExit={() => setRun(null)} />;

  const pool = (all || []).filter(it => it.q.s === subject);
  const topics = ["All", ...Array.from(new Set(pool.map(it => it.topic)))];
  const chosen = pool.filter(it => topic === "All" || it.topic === topic);
  const count = id => (all || []).filter(it => it.q.s === id).length;
  const start = () => { const s = chosen.slice().sort(() => Math.random() - .5); setRun(size ? s.slice(0, size) : s); };

  return (
    <div>
      <Link className="back" href="/"><ChevronLeft size={18} />Today</Link>
      <h1>Practice by subject</h1>
      <p className="lede">Questions from every ready day, plus the GK question bank, mixed in random order.</p>
      <div className="list" role="radiogroup" aria-label="Subject">
        {SUBJECTS.map(({ id, name, icon: I, note }) => (
          <button key={id} className="row" role="radio" aria-checked={subject === id} onClick={() => { setSubject(id); setTopic("All"); }}
            style={subject === id ? { background: "var(--blue-2)" } : undefined}>
            <span className="ic"><I size={19} /></span>
            <span className="tx"><b>{name}</b><small>{all ? `${count(id)} questions` : "Loading…"}, {note}</small></span>
          </button>))}
      </div>
      {topics.length > 2 && <>
        <h2>Topic</h2>
        <div className="filters" role="group" aria-label="Topic">
          {topics.map(t => <button key={t} aria-pressed={topic === t} onClick={() => setTopic(t)}>{t}</button>)}
        </div>
      </>}
      <h2>How many</h2>
      <div className="filters" role="group" aria-label="Number of questions">
        {SIZES.map(n => <button key={n} aria-pressed={size === n} onClick={() => setSize(n)}>{n ? n : `All ${chosen.length}`}</button>)}
      </div>
      <div className="modes" role="group" aria-label="Mode">
        <button aria-pressed={mode === "practice"} onClick={() => setSettings({ ...settings, mode: "practice" })}><b><GraduationCap size={18} />Practice</b><small>Answer shown after each question</small></button>
        <button aria-pressed={mode === "exam"} onClick={() => setSettings({ ...settings, mode: "exam" })}><b><Timer size={18} />Exam</b><small>54 seconds per question</small></button>
      </div>
      <button className="btn" disabled={!chosen.length} onClick={start}><Play size={18} />Start {size && size < chosen.length ? size : chosen.length} questions</button>
    </div>
  );
}
