import React from "react";
import { useTranslation } from "react-i18next";
import OverviewPage from "./components/OverviewPage";

export default function Teaching() {
  const { t } = useTranslation();

  return (
    <OverviewPage
      seo={{
        title: "Teaching",
        description: "Interactive Killercoda training scenarios and podcasts on AI and cloud computing.",
        url: "https://alexis-carbillet.com/teaching",
      }}
      title={t("nav.teaching")}
      description={t("teaching.description")}
      items={[
        { key: "killercoda", title: t("nav.killercoda"), description: t("overviews.training.subtitle"), url: "/teaching/killercoda" },
        { key: "podcasts", title: t("nav.podcasts"), description: t("overviews.podcasts.subtitle"), url: "/teaching/podcasts" },
      ]}
    />
  );
}
