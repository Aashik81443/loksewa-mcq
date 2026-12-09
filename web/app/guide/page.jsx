import Link from "next/link";
import { ChevronRight, FileText } from "lucide-react";
import { getGuide } from "@/lib/data";
import { GUIDE_ICONS } from "@/components/icons";
export const metadata = { title: "Guide | Lok Sewa Prep" };
const BLURB = { exam: "Dates, posts, structure, weightage, rules", syllabus: "Every unit of Paper I and Paper II", strategy: "Daily routine, negative marking, free resources",
  "current-affairs": "Current affairs, 16th Plan, census, constitution", writing: "Essay and proposal formats, policy facts, topics",
  "case-study": "Answer template, worked example, scenarios", interview: "Group discussion and interview preparation" };
export default function Page() {
  return (<div>
    <h1>Guide</h1><p className="lede">Everything about the exam that is not a daily topic.</p>
    <div className="list">{getGuide().map(g => { const I = GUIDE_ICONS[g.slug] || FileText; return (
      <Link key={g.slug} className="row" href={`/guide/${g.slug}/`}><span className="ic"><I size={19} /></span>
        <span className="tx"><b>{g.title}</b><small>{BLURB[g.slug]}</small></span><ChevronRight className="go" size={20} /></Link>); })}</div>
  </div>);
}
