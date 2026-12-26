import { getTranslations, setRequestLocale } from "next-intl/server";
import {
  AlgorithmsInAI,
  ComplexityChart,
  WhyItStillMatters,
} from "../../../components/DsaVisuals";
import SearchLevels from "../../../components/SearchLevels";
import { pageMetadata } from "../../../lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  return pageMetadata({
    locale,
    path: "/dsa",
    title: "Data Structures & Algorithms",
    description:
      "Data structures and algorithms for software engineers and AI builders: complexity analysis, why they power AI, and visual explanations.",
  });
}

export default async function DsaPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("dsa");

  return (
    <div className="fade-in dsa-page">
      <h1 className="section-h">{t("title")}</h1>
      <p className="section-lead">{t("lead")}</p>

      <SearchLevels />
      <ComplexityChart />
      <AlgorithmsInAI />
      <WhyItStillMatters />

      <div className="dsa-viz-block dsa-body">
        {["body1", "body2", "body3"].map((key) => (
          <p key={key}>{t(key)}</p>
        ))}
      </div>
    </div>
  );
}
