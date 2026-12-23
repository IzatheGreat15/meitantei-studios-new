import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "../../components/case-studies/CaseStudyPage";
import { caseStudies, getCaseStudy } from "../../components/case-studies/data";

// Prerender one page per case study at build time.
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/case-studies/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const study = getCaseStudy(slug);
  if (!study) return {};
  return {
    title: `${study.client} Case Study | Meitantei Studios`,
    description: study.description,
  };
}

export default async function Page(props: PageProps<"/case-studies/[slug]">) {
  const { slug } = await props.params;
  const index = caseStudies.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();

  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  return <CaseStudyPage study={study} next={next} />;
}
