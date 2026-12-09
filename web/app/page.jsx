import Home from "@/components/Home";
import { getIndex } from "@/lib/data";
export default function Page() { return <Home index={getIndex()} />; }
