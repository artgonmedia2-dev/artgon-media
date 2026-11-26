import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LocalLanding from "@/components/LocalLanding";
import { getServicePage, servicePages } from "@/lib/local";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getServicePage((await params).slug);
  if (!p) return {};
  return {
    title: p.metaTitle,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { title: `${p.h1} | Artgon MEDIA`, description: p.description, url: p.path, type: "website" },
  };
}

export default async function Page({ params }: Props) {
  const p = getServicePage((await params).slug);
  if (!p) notFound();
  return <LocalLanding page={p} />;
}
