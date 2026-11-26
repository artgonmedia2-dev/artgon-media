import type { Metadata } from "next";
import LocalLanding from "@/components/LocalLanding";
import { agencePage as p } from "@/lib/local";

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.description,
  alternates: { canonical: p.path },
  openGraph: { title: `${p.h1} | Artgon MEDIA`, description: p.description, url: p.path, type: "website" },
};

export default function Page() {
  return <LocalLanding page={p} />;
}
