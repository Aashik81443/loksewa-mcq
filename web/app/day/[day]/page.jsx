import DayView from "@/components/DayView";
import { getIndex, getDay } from "@/lib/data";
export const dynamicParams = false;
export function generateStaticParams() { return getIndex().map(d => ({ day: String(d.day) })); }
export async function generateMetadata({ params }) { const { day } = await params; return { title: `Day ${day} | Lok Sewa Prep` }; }
export default async function Page({ params }) {
  const { day } = await params;
  const n = Number(day);
  const entry = getIndex().find(d => d.day === n);
  return <DayView day={n} entry={entry} data={getDay(n)} />;
}
