"use client";
import Link from "next/link";
import { useState } from "react";
import { BookOpen, ListChecks, PenLine, ChevronRight, CircleCheck, RotateCcw, Download, ClipboardList, Newspaper, Landmark } from "lucide-react";
import { useStore, todayISO, daysLeft, fmtDate, saveOffline } from "@/lib/client";

export default function Home({ index }) {
  const [results] = useStore("results", {});
  const [read] = useStore("read", {});
  const [written] = useStore("written", {});
  const [off, setOff] = useState("");
  const today = todayISO();
  const avail = index.filter(d => d.count);
  const tEntry = index.find(d => d.date === today) || (today < index[0].date ? index[0] : null);
  const done = avail.filter(d => results[d.day]);
  const avg = done.length ? Math.round(done.reduce((s, d) => s + results[d.day].best / d.count * 100, 0) / done.length) : null;
  const mistakes = Object.values(results).reduce((s, r) => s + (r.wrong ? r.wrong.length : 0), 0);
  const state = d => { const a = !!read[d.day], b = !!results[d.day]; return a && b ? "done" : a || b ? "half" : d.count ? "ready" : ""; };

  async function offline() {
    try { setOff("Saving…"); await saveOffline(index, (n, t) => setOff(`Saving ${n} of ${t}…`)); setOff("Saved. The app works without internet now."); }
    catch { setOff("Could not save. Try again with internet."); }
  }

  return (
    <div>
      <section className="admit" aria-label="Exam countdown">
        <div className="stub"><b>{daysLeft()}</b><span>days left</span></div>
        <div className="body">
          <h1>Computer Engineer written exam</h1>
          <dl>
            <dt>Paper I</dt><dd>Chaitra 3, 2083 (17 Mar 2027), 2 PM</dd>
            <dt>Paper II</dt><dd>Chaitra 4, 2083 (18 Mar 2027), 2 PM</dd>
            <dt>Posts</dt><dd>67 (37 open)</dd>
          </dl>
        </div>
      </section>

      {tEntry && (
        <section className="todaycard" aria-label="Today's study">
          <header>
            <div className="meta">{tEntry.date === today ? "Today" : "First day"}: Day {tEntry.day}, {fmtDate(tEntry.date)}</div>
            <h2>{tEntry.topic}</h2>
          </header>
          {tEntry.count ? <>
            <Link className={"task" + (read[tEntry.day] ? " ok" : "")} href={`/day/${tEntry.day}/#notes`}>
              <span className="ic">{read[tEntry.day] ? <CircleCheck size={20} /> : <BookOpen size={20} />}</span>
              <span><b>Read the notes</b><small>Technical topic, then GK: {tEntry.gk || "review"}</small></span><ChevronRight className="go" size={20} />
            </Link>
            <Link className={"task" + (results[tEntry.day] ? " ok" : "")} href={`/day/${tEntry.day}/#mcq`}>
              <span className="ic">{results[tEntry.day] ? <CircleCheck size={20} /> : <ListChecks size={20} />}</span>
              <span><b>Answer {tEntry.count} MCQs</b><small>{results[tEntry.day] ? `Best so far ${results[tEntry.day].best} of ${tEntry.count}` : "Practice or timed exam mode"}</small></span><ChevronRight className="go" size={20} />
            </Link>
            {tEntry.written && <Link className={"task" + (written[tEntry.day] ? " ok" : "")} href={`/day/${tEntry.day}/#written`}>
              <span className="ic">{written[tEntry.day] ? <CircleCheck size={20} /> : <PenLine size={20} />}</span>
              <span><b>Write the 10-mark answer</b><small>25 minutes, then compare with the outline</small></span><ChevronRight className="go" size={20} />
            </Link>}
          </> : <div className="task"><span className="meta">Material for this day arrives in its weekly batch.</span></div>}
        </section>
      )}

      <div className="strip">
        <div><b>{Object.keys(read).length}</b><span>notes read</span></div>
        <div><b>{done.length}</b><span>MCQ sets done</span></div>
        <div><b>{avg === null ? "–" : avg + "%"}</b><span>average best</span></div>
      </div>

      <section className="sheet" aria-label="Progress by day">
        <div className="sheet-head"><h2>Your 98 study days</h2><span className="meta">{avail.length} days ready</span></div>
        <div className="omr">
          {index.map(d => (
            <Link key={d.day} href={`/day/${d.day}/`} aria-label={`Day ${d.day}, ${fmtDate(d.date)}`}
              className={[state(d), d.date === today ? "is-today" : "", d.phase === "Exam" ? "is-exam" : ""].join(" ")}>{d.day}</Link>
          ))}
        </div>
        <div className="legend">
          <span><i />ready</span><span><i className="h" />notes or MCQs done</span><span><i className="d" />both done</span>
        </div>
      </section>

      <div className="list">
        {mistakes > 0 && <Link className="row" href="/mistakes/"><span className="ic"><RotateCcw size={19} /></span><span className="tx"><b>Fix my mistakes</b><small>{mistakes} wrong or skipped questions across all days</small></span><ChevronRight className="go" size={20} /></Link>}
        <Link className="row" href="/practice/?s=GK"><span className="ic"><Landmark size={19} /></span><span className="tx"><b>Practice by subject</b><small>GK, Reasoning or Technical questions from all days, plus the GK bank</small></span><ChevronRight className="go" size={20} /></Link>
        <Link className="row" href="/guide/current-affairs/"><span className="ic"><Newspaper size={19} /></span><span className="tx"><b>GK quick facts</b><small>Current affairs, constitution, census, 16th Plan</small></span><ChevronRight className="go" size={20} /></Link>
        <Link className="row" href="/guide/exam/"><span className="ic"><ClipboardList size={19} /></span><span className="tx"><b>Exam rules and marking</b><small>Structure, weightage, negative marking</small></span><ChevronRight className="go" size={20} /></Link>
        <button className="row" onClick={offline}><span className="ic"><Download size={19} /></span><span className="tx"><b>Save for offline use</b><small>{off || "Download every ready day so the app works without internet"}</small></span></button>
      </div>
      <p className="foot">Scoring in Paper I: +1 correct, −0.2 wrong, 0 skipped.</p>
    </div>
  );
}
