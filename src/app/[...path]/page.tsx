import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { marketingPages } from "@/content/pages";
import { MarketingRoute } from "@/components/marketing-route";
export const dynamicParams = false;
export function generateStaticParams() { return marketingPages.map(page => ({ path: page.path.split("/") })); }
type Props = { params: Promise<{ path: string[] }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { path } = await params;
  const page = marketingPages.find(page => page.path === path.join("/"));
  if (!page) notFound();
  return { title: `${page.title} | Citryn`, description: page.description, alternates: { canonical: `/${page.path}/` }, openGraph: { title: page.title, description: page.description, url: `/${page.path}/` }, ...(page.path === "onyx/access" ? { robots: { index: false, follow: true } } : {}) };
}
export default async function Page({ params }: Props) {
  const { path } = await params;
  const page = marketingPages.find(page => page.path === path.join("/"));
  if (!page) notFound();
  return <MarketingRoute page={page}/>;
}
