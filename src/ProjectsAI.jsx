import React from "react";
import { useTranslation } from "react-i18next";
import OverviewPage from "./components/OverviewPage";

export default function ProjectsAI() {
  const { t } = useTranslation();

  return (
    <OverviewPage
      seo={{
        title: "AI Projects",
        description: "AI projects: an automated AI newsletter and AI-powered investment tools.",
        url: "https://alexis-carbillet.com/projects/ai",
      }}
      title={t("aiProjects.header")}
      description={t("aiProjects.description")}
      items={[
        { key: "ai-newsletter", title: t("projects.aiNewsletter.title"), description: t("overviews.projects.aiNewsletter"), url: "/projects/ai-newsletter" },
        { key: "invest-tools", title: t("projects.investTools.title"), description: t("overviews.projects.investTools"), url: "/projects/invest-tools" },
      ]}
    />
  );
}
