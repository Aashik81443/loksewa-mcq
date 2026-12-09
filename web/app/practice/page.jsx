import Practice from "@/components/Practice";
import { getIndex } from "@/lib/data";
export const metadata = { title: "Practice by subject | Lok Sewa Prep" };
export default function Page() { return <Practice index={getIndex()} />; }
