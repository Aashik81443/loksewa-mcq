import DaysList from "@/components/DaysList";
import { getIndex } from "@/lib/data";
export const metadata = { title: "All days | Lok Sewa Prep" };
export default function Page() { return <DaysList index={getIndex()} />; }
