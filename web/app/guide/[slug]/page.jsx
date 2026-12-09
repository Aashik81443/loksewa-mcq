import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { getGuide, mdToHtml } from "@/lib/data";
export const dynamicParams = false;
export function generateStaticParams() { return getGuide().map(g => ({ slug: g.slug })); }
export async function generateMetadata({ params }) { const { slug } = await params; const g = getGuide().find(x => x.slug === slug); return { title: `${g.title} | Lok Sewa Prep` }; }
export default async function Page({ params }) {
  const { slug } = await params;
  const g = getGuide().find(x => x.slug === slug);
  return (<div>
    <Link className="back" href="/guide/"><ChevronLeft size={18} />Guide</Link>
    <h1>{g.title}</h1>
    <article className="prose" dangerouslySetInnerHTML={{ __html: mdToHtml(g.md) }} />
  </div>);
}
