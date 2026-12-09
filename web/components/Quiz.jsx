"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Timer, Lightbulb, RotateCcw, Flag, House } from "lucide-react";
import Link from "next/link";
import { NEGATIVE, SECONDS_PER_Q, net } from "@/lib/client";

/* items: [{ key, q, day, idx }] ; onFinish({c,w,s,score,wrongKeys}) */
export default function Quiz({ items, mode, title, onFinish, onExit, backHref }) {
  const [i, setI] = useState(0);
  const [ans, setAns] = useState({});
  const [shown, setShown] = useState({});
  const [result, setResult] = useState(null);
  const [onlyWrong, setOnlyWrong] = useState(false);
  const [round, setRound] = useState(items);
  const endAt = useRef(mode === "exam" ? Date.now() + items.length * SECONDS_PER_Q * 1000 : null);
  const [left, setLeft] = useState(endAt.current ? items.length * SECONDS_PER_Q : 0);

  useEffect(() => {
    if (!endAt.current || result) return;
    const t = setInterval(() => {
      const l = Math.max(0, Math.round((endAt.current - Date.now()) / 1000));
      setLeft(l); if (l <= 0) { clearInterval(t); finish(); }
    }, 1000);
    return () => clearInterval(t);
  }); // eslint-disable-line

  function finish() {
    let c = 0, w = 0, s = 0; const wrongKeys = [];
    round.forEach(it => { const a = ans[it.key]; if (a === undefined) { s++; wrongKeys.push(it.key); } else if (a === it.q.a) c++; else { w++; wrongKeys.push(it.key); } });
    const r = { c, w, s, score: net(c, w), wrongKeys };
    setResult(r); onFinish && onFinish(r, round); window.scrollTo(0, 0);
  }
  function confirmFinish() {
    const n = round.length - Object.keys(ans).length;
    if (n && !confirm(`${n} question${n > 1 ? "s" : ""} not answered. Finish anyway?`)) return;
    finish();
  }
  function retryWrong() {
    const next = round.filter(it => result.wrongKeys.includes(it.key));
    setRound(next); setAns({}); setShown({}); setResult(null); setI(0);
    endAt.current = mode === "exam" ? Date.now() + next.length * SECONDS_PER_Q * 1000 : null;
    window.scrollTo(0, 0);
  }

  if (result) {
    const n = round.length, pct = Math.round(result.score / n * 100);
    const list = round.filter(it => !onlyWrong || result.wrongKeys.includes(it.key));
    return (
      <div>
        <button className="back" onClick={onExit}><ChevronLeft size={18} />Back</button>
        <div className="score">
          <div className="meta">{title}: net score with −{NEGATIVE} per wrong answer</div>
          <div className="n">{result.score}<small> / {n}</small></div>
          <div className="meta">{pct}% · {pct >= 70 ? "Strong. Keep this pace." : pct >= 50 ? "Fair. Read the explanations for each miss." : "Re-read the notes, then retry the misses."}</div>
          <div className="tally">
            <div style={{ background: "var(--green-2)", color: "var(--green)" }}><b>{result.c}</b>correct</div>
            <div style={{ background: "var(--crimson-2)", color: "var(--crimson)" }}><b>{result.w}</b>wrong</div>
            <div style={{ background: "var(--rule-2)", color: "var(--ink-2)" }}><b>{result.s}</b>skipped</div>
            <div style={{ background: "var(--amber-2)", color: "var(--amber)" }}><b>−{Math.round(result.w * NEGATIVE * 10) / 10}</b>penalty</div>
          </div>
        </div>
        {result.wrongKeys.length > 0 && <button className="btn" onClick={retryWrong}><RotateCcw size={18} />Retry {result.wrongKeys.length} missed</button>}
        <div className="filters" role="group" aria-label="Review filter">
          <button aria-pressed={!onlyWrong} onClick={() => setOnlyWrong(false)}>All questions</button>
          <button aria-pressed={onlyWrong} onClick={() => setOnlyWrong(true)}>Only mistakes</button>
        </div>
        <div className="box">
          {list.length ? list.map((it, k) => { const a = ans[it.key], ok = a === it.q.a; return (
            <div className="rev" key={it.key}>
              <div className="meta">Q{round.indexOf(it) + 1}{it.q.s ? `, ${it.q.s}` : ""}{it.day ? `, Day ${it.day}` : ""} {ok ? "✓" : a === undefined ? "– skipped" : "✗"}</div>
              <div className="q">{it.q.q}</div>
              {!ok && a !== undefined && <div className="y">Your answer: ({"abcd"[a]}) {it.q.o[a]}</div>}
              <div className="c">Correct: ({"abcd"[it.q.a]}) {it.q.o[it.q.a]}</div>
              <div className="e">{it.q.e}</div>
            </div>); }) : <div className="empty">No mistakes in this set.</div>}
        </div>
        <div className="qbar"><div className="in">
          <Link href="/" style={{ flex: 1 }}><button style={{ width: "100%" }}><House size={18} />Home</button></Link>
          {backHref && <Link href={backHref} style={{ flex: 1 }} onClick={onExit}><button className="p" style={{ width: "100%" }}>Back to day</button></Link>}
        </div></div>
      </div>
    );
  }

  const it = round[i], q = it.q, chosen = ans[it.key], reveal = mode === "practice" && shown[it.key];
  const pick = k => {
    if (reveal) return;
    if (mode === "practice") { setAns({ ...ans, [it.key]: k }); setShown({ ...shown, [it.key]: true }); }
    else { const n = { ...ans }; if (n[it.key] === k) delete n[it.key]; else n[it.key] = k; setAns(n); }
  };
  const go = k => { setI(k); window.scrollTo(0, 0); };
  const last = i === round.length - 1;
  return (
    <div>
      <button className="back" onClick={() => { if (Object.keys(ans).length && !confirm("Leave this set? Your answers will be lost.")) return; onExit(); }}><ChevronLeft size={18} />{title}</button>
      <div className="qtop">
        <span>Question {i + 1} of {round.length}</span>
        {endAt.current ? <span className={"timer" + (left < 60 ? " low" : "")}><Timer size={16} />{Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}</span>
          : <span>{Object.keys(ans).length} answered</span>}
      </div>
      <div className="bar"><i style={{ width: `${(i + 1) / round.length * 100}%` }} /></div>
      {q.s && <div className="qsec">{q.s}{it.day ? `, Day ${it.day}` : ""}</div>}
      <div className="qtext">{q.q}</div>
      <div role="radiogroup" aria-label="Options">
        {q.o.map((o, k) => {
          let cls = "opt";
          if (reveal) { if (k === q.a) cls += " right"; else if (k === chosen) cls += " wrong"; } else if (k === chosen) cls += " sel";
          return <button key={k} className={cls} role="radio" aria-checked={k === chosen} onClick={() => pick(k)} disabled={reveal}><span className="bub">{"abcd"[k]}</span><span>{o}</span></button>;
        })}
      </div>
      {reveal && <div className="explain"><Lightbulb size={18} /><div><b>{chosen === q.a ? "Correct." : chosen === undefined ? "Skipped." : "Wrong."}</b> {q.e}</div></div>}
      <details className="pal"><summary>Answer sheet</summary>
        <div className="palgrid">{round.map((x, k) => {
          let c = ""; if (mode === "practice" && shown[x.key]) c = ans[x.key] === x.q.a ? "r" : "w"; else if (ans[x.key] !== undefined) c = "a";
          return <button key={x.key} className={c + (k === i ? " cur" : "")} onClick={() => go(k)} aria-label={`Question ${k + 1}`}>{k + 1}</button>;
        })}</div>
      </details>
      <button className="btn ghost" onClick={confirmFinish} style={{ marginTop: 16 }}><Flag size={18} />Finish and see result</button>
      <div className="qbar"><div className="in">
        <button onClick={() => go(i - 1)} disabled={i === 0}><ChevronLeft size={18} />Prev</button>
        {mode === "practice" && !reveal && <button onClick={() => setShown({ ...shown, [it.key]: true })}>Skip</button>}
        <button className="p" onClick={() => last ? confirmFinish() : go(i + 1)}>{last ? "Finish" : <>Next<ChevronRight size={18} /></>}</button>
      </div></div>
    </div>
  );
}
