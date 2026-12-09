"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BookOpen, ListChecks, PenLine, ChevronLeft, CircleCheck, Circle, Play, Shuffle, RotateCcw, Timer, GraduationCap, ChevronDown, Landmark, Brain, Cpu } from "lucide-react";
import Quiz from "@/components/Quiz";
import { useStore, fmtDate, SECONDS_PER_Q } from "@/lib/client";

export default function DayView({ day, entry, data }) {
  const [tab, setTab] = useState("notes");
  const [results, setResults] = useStore("results", {});
  const [read, setRead] = useStore("read", {});
  const [written, setWritten] = useStore("written", {});
  const [settings, setSettings] = useStore("settings", { mode: "practice" });
  const [quiz, setQuiz] = useState(null);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    const fromHash = () => { const h = location.hash.slice(1); if (["notes", "mcq", "written"].includes(h)) setTab(h); };
    fromHash(); window.addEventListener("hashchange", fromHash); return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  useEffect(() => { setDraft(written[day] || ""); }, [written[day]]); // eslint-disable-line
  const switchTab = t => { setTab(t); history.replaceState(null, "", "#" + t); };

  if (!data) return (
    <div>
      <Link className="back" href="/days/"><ChevronLeft size={18} />All days</Link>
      <div className="meta">Day {day}, {fmtDate(entry.date)}</div>
      <h1>{entry.topic}</h1>
      {entry.gk && <p className="lede">GK: {entry.gk}</p>}
      {entry.reasoning && <p className="lede">Reasoning: {entry.reasoning}</p>}
      <div className="box"><p style={{ margin: 0 }}>Notes and questions for this day arrive in its weekly batch. Until then, read ahead from your textbook or the Guide.</p></div>
    </div>
  );

  const qs = data.questions, n = qs.length, r = results[day], mode = settings.mode || "practice";
  const items = idxs => idxs.map(i => ({ key: i, q: qs[i], idx: i }));
  const start = order => setQuiz({ order, retry: order.length !== n });

  if (quiz) return (
    <Quiz items={items(quiz.order)} mode={mode} title={`Day ${day}`} backHref={`/day/${day}/#mcq`}
      onExit={() => { setQuiz(null); switchTab("mcq"); window.scrollTo(0, 0); }}
      onFinish={(res, round) => {
        setResults(prev => {
          const p = { ...prev };
          if (!quiz.retry && round.length === n) {
            const old = p[day] || { best: -Infinity, attempts: 0 };
            p[day] = { best: Math.max(old.best, res.score), last: res.score, attempts: old.attempts + 1, wrong: res.wrongKeys, at: Date.now() };
          } else if (p[day]) {
            const inRound = round.map(x => x.key);
            p[day] = { ...p[day], wrong: (p[day].wrong || []).filter(k => res.wrongKeys.includes(k) || !inRound.includes(k)) };
          }
          return p;
        });
      }} />
  );

  return (
    <div>
      <Link className="back" href="/days/"><ChevronLeft size={18} />All days</Link>
      <div className="meta">Day {day}, {fmtDate(data.date, { weekday: "long", day: "numeric", month: "long" })}</div>
      <h1>{data.topic}</h1>
      <div className="tabs" role="tablist">
        {[["notes", "Notes", BookOpen], ["mcq", "MCQs", ListChecks], ["written", "Written", PenLine]].map(([k, t, I]) =>
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => switchTab(k)}><I size={18} />{t}</button>)}
      </div>

      {tab === "notes" && (data.notesHtml ? <>
        <article className="prose" dangerouslySetInnerHTML={{ __html: data.notesHtml }} />
        <button className={"btn" + (read[day] ? " ghost" : "")} onClick={() => setRead(p => { const x = { ...p }; if (x[day]) delete x[day]; else x[day] = true; return x; })}>
          {read[day] ? <><CircleCheck size={19} />Notes marked as read</> : <><Circle size={19} />Mark notes as read</>}
        </button>
        <button className="btn ghost" onClick={() => { switchTab("mcq"); window.scrollTo(0, 0); }}><ListChecks size={19} />Practise {n} MCQs</button>
      </> : <div className="empty">No notes for this day.</div>)}

      {tab === "mcq" && <>
        {r && <div className="chips" style={{ margin: "12px 0" }}>
          <span className={"chip " + (r.best / n >= .7 ? "ok" : r.best / n >= .5 ? "mid" : "bad")}>Best {r.best}/{n}</span>
          <span className="chip">Last {r.last}/{n}</span><span className="chip">{r.attempts} attempt{r.attempts > 1 ? "s" : ""}</span></div>}
        <div className="modes" role="group" aria-label="Mode">
          <button aria-pressed={mode === "practice"} onClick={() => setSettings({ ...settings, mode: "practice" })}><b><GraduationCap size={18} />Practice</b><small>See the answer and explanation after each question</small></button>
          <button aria-pressed={mode === "exam"} onClick={() => setSettings({ ...settings, mode: "exam" })}><b><Timer size={18} />Exam</b><small>{Math.round(n * SECONDS_PER_Q / 60)} minutes, result at the end</small></button>
        </div>
        <button className="btn" onClick={() => start(qs.map((_, i) => i))}><Play size={18} />Start all {n} questions</button>
        {r && r.wrong && r.wrong.length > 0 && <button className="btn ghost" onClick={() => start(r.wrong.filter(k => typeof k === "number"))}><RotateCcw size={18} />Retry my {r.wrong.length} missed</button>}
        <button className="btn ghost" onClick={() => start(qs.map((_, i) => i).sort(() => Math.random() - .5))}><Shuffle size={18} />Start in random order</button>
        <h2>Practise one section</h2>
        <div className="list">
          {[["Technical", "Technical", Cpu], ["GK", "General Awareness (GK)", Landmark], ["Reasoning", "Reasoning", Brain]].map(([sec, name, I]) => {
            const idx = qs.map((q, i) => q.s === sec ? i : -1).filter(i => i >= 0);
            return idx.length ? <button key={sec} className="row" onClick={() => start(idx)}><span className="ic"><I size={19} /></span>
              <span className="tx"><b>{name}</b><small>{idx.length} questions from today</small></span><Play className="go" size={18} /></button> : null;
          })}
          <Link className="row" href="/practice/?s=GK"><span className="ic"><Landmark size={19} /></span><span className="tx"><b>More GK practice</b><small>GK question bank and every day's GK questions</small></span><ChevronDown className="go" size={18} style={{ transform: "rotate(-90deg)" }} /></Link>
        </div>
      </>}

      {tab === "written" && (data.written ? <>
        <div className="box">
          <div className="meta">10 marks, about 25 minutes</div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: data.written.qHtml }} />
        </div>
        <p className="meta">Write on paper first: that is how you will answer in the exam. You can also type here; it is saved on this phone.</p>
        <textarea value={draft} placeholder="Type your answer…" onChange={e => { setDraft(e.target.value); }} onBlur={() => setWritten(p => ({ ...p, [day]: draft }))} />
        <details className="outline"><summary><ChevronDown size={18} />Show answer outline and marking guide</summary>
          <div className="prose" dangerouslySetInnerHTML={{ __html: data.written.outlineHtml }} />
        </details>
        <Link className="btn ghost" href="/guide/writing/"><PenLine size={18} />How to write high-scoring answers</Link>
      </> : <div className="box">This is a test day, so there is no written question. Use the MCQs tab.</div>)}
    </div>
  );
}
