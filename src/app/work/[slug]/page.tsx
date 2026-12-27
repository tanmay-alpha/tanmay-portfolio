import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyView } from "@/components/case-study/case-study-view";
import { CASE_STUDIES, getCaseStudy } from "@/components/case-study/data";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.name} case study`,
    description: study.description,
    alternates: { canonical: `/work/${study.slug}` },
    // A segment-level openGraph object replaces the root one, so the
    // root opengraph-image has to be listed again here.
    openGraph: {
      type: "article",
      url: `/work/${study.slug}`,
      title: `${study.name} case study — Tanmay Mangal`,
      description: study.description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Tanmay Mangal" }],
    },
    // Without this, shared links show the home page's title and description.
    twitter: {
      card: "summary_large_image",
      title: `${study.name} case study — Tanmay Mangal`,
      description: study.description,
      images: ["/opengraph-image"],
      creator: "@TanmayEquity",
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  return <CaseStudyView study={study} />;
}
