import React from "react";
import { Link } from "react-router-dom";
import Navbar from './components/Navbar';
import SEO from './components/SEO';
import { useTranslation } from 'react-i18next';

export default function Projects() {
  const { t } = useTranslation();

  const projects = [
    {
      key: 'homelab',
      title: t('homelab.header'),
      description: t('homelab.summary'),
      url: '/projects/homelab'
    },
    {
      key: 'ai',
      title: t('aiProjects.header'),
      description: t('aiProjects.description'),
      url: '/projects/ai'
    },
    {
      key: 'archive',
      title: t('archive.header'),
      description: t('archive.summary'),
      url: '/projects/archive'
    }
  ];

  return (
    <>
      <SEO
        title="Projects"
        description="Explore my various projects in software development."
        url="https://alexis-carbillet.com/projects"
      />
      <Navbar />
      <section className="section" style={{ marginTop: '50px' }}>
        <div className="container" style={{ padding: '2rem' }}>
          <h3 className="title is-3">{t("overviews.projects.header")}</h3>
          <p className="subtitle is-6">{t("overviews.projects.subtitle")}</p>
          <div className="columns is-multiline">
            {projects.map((project) => (
              <div className="column is-one-third" key={project.key}>
                <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <div className="card-content" style={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <p className="title is-4">{project.title}</p>
                    <p className="subtitle is-6">{project.description}</p>
                    <Link className="button is-primary" to={project.url} style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>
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