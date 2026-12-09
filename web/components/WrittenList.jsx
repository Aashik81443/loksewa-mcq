"use client";
import Link from "next/link";
import { ChevronRight, CircleCheck, PenLine, FileText, Hospital } from "lucide-react";
import { useStore } from "@/lib/client";
export default function WrittenList({ days }) {
  const [written] = useStore("written", {});
  return (<div>
    <h1>Written practice</h1>
    <p className="lede">Paper II is 100 marks in 3 hours: two 5-mark answers, seven 10-mark answers and one 20-mark case study.</p>
    <div className="list">
      <Link className="row" href="/guide/writing/"><span className="ic"><FileText size={19} /></span><span className="tx"><b>Technical writing, 10 marks</b><small>Essay and proposal formats, policy facts, 12 topics</small></span><ChevronRight className="go" size={20} /></Link>
      <Link className="row" href="/guide/case-study/"><span className="ic"><Hospital size={19} /></span><span className="tx"><b>Case study, 20 marks</b><small>Template, worked example, 15 scenarios</small></span><ChevronRight className="go" size={20} /></Link>
    </div>
    <h2>Daily 10-mark questions</h2>
    <div className="list">{days.length ? days.map(d => (
      <Link key={d.day} className="row" href={`/day/${d.day}/#written`}>
        <span className="ic">{written[d.day] ? <CircleCheck size={19} /> : <PenLine size={19} />}</span>
        <span className="tx"><b>Day {d.day}</b><small>{d.q}</small></span><ChevronRight className="go" size={20} /></Link>)) : <div className="empty">No written questions yet.</div>}</div>
  </div>);
}
