import WrittenList from "@/components/WrittenList";
import { getIndex, getDay } from "@/lib/data";
export const metadata = { title: "Written practice | Lok Sewa Prep" };
export default function Page() {
  const days = getIndex().filter(d => d.written).map(d => { const x = getDay(d.day); return { day: d.day, q: x.written.q.slice(0, 140) + (x.written.q.length > 140 ? "…" : "") }; });
  return <WrittenList days={days} />;
}
