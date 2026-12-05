import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Navbar from "./Navbar";
import SEO from "./SEO";

// A simple page listing sub-sections as equal-height cards linking inside the site.
export default function OverviewPage({ seo, title, description, items }) {
  const { t } = useTranslation();

  return (
    <>
      <SEO {...seo} />
      <Navbar />
      <section className="section" style={{ marginTop: "50px" }}>
        <div className="container" style={{ padding: "2rem" }}>
          <h3 className="title is-3">{title}</h3>
          <p className="subtitle is-6">{description}</p>
          <div className="columns is-multiline">
            {items.map((item) => (
              <div className="column is-half" key={item.key}>
                <div className="card" style={{ height: "100%", display: "flex", flexDirection: "column" }}>
                  <div className="card-content" style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}>
                    <p className="title is-4">{item.title}</p>
                    <p className="subtitle is-6">{item.description}</p>
                    <Link className="button is-primary" to={item.url} style={{ marginTop: "auto", alignSelf: "flex-start" }}>
                      {t("buttons.details")}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
