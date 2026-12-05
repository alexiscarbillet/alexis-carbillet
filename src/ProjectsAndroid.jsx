import React, { useState } from "react";
import Navbar from './components/Navbar';
import SEO from './components/SEO';
import { useTranslation } from 'react-i18next';

export default function ProjectsAndroid() {
  const { t } = useTranslation();

  // State to manage the active filter: 'all', 'android', or 'flutter'
  const [filter, setFilter] = useState('flutter');

  const androidApps = [
    { title: "Unit converter", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/unit%20converter", descriptionKey: "projects.desc.android.unitConverter", tech: "android", archived: true },
    { title: "Canadian animals", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/canadiananimals", descriptionKey: "projects.desc.android.canadianAnimals", tech: "android", archived: true },
    { title: "Tic Tac Toe", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/tictactoe", descriptionKey: "projects.desc.android.ticTacToe", tech: "android", archived: true },
    { title: "Span sheets", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/SpanSheets", descriptionKey: "projects.desc.android.spanSheets", tech: "android", archived: true },
    { title: "HTML colors", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/htmlcolorguess", descriptionKey: "projects.desc.android.htmlColors", tech: "android", archived: true },
    { title: "Fun with capitals", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/Funwithcapitals", descriptionKey: "projects.desc.android.funWithCapitals", tech: "android", archived: true },
    { title: "Fun with flags", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/funwithflags", descriptionKey: "projects.desc.android.funWithFlags", tech: "android", archived: true },
    { title: "Training Canadian Citizenship", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/trainingcanadiancitizen", descriptionKey: "projects.desc.android.trainingCanadianCitizenship", tech: "android", archived: true },
    { title: "Random words", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/android_apps_archive/advancedwords", descriptionKey: "projects.desc.android.randomWords", tech: "android", archived: true },
    { title: "Language Flashcards", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/flutter_apps_archive/language_flashcards", descriptionKey: "projects.desc.android.languageFlashcards", tech: "flutter", archived: true },
    { title: "Scavenger hunt", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/flutter_apps_archive/scavenger-hunt", descriptionKey: "projects.desc.android.scavengerHunt", tech: "flutter", archived: true },
    { title: "LearnIT", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/flutter_apps_archive/learn_it", descriptionKey: "projects.desc.android.learnIT", tech: "flutter", archived: true },
    { title: "LearnHardware", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/flutter_apps_archive/learn_hardware", descriptionKey: "projects.desc.android.learnHardware", tech: "flutter", archived: true },
    { title: "Chess Puzzles", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/flutter_apps_archive/chess_puzzles", descriptionKey: "projects.desc.android.chessPuzzles", tech: "flutter", archived: true },
    { title: "BrainCare", url2: "https://github.com/alexiscarbillet/archive_code/tree/main/flutter_apps_archive/brain-care", descriptionKey: "projects.desc.android.brainCare", tech: "flutter", archived: true },
  ];

  // Filter the list based on state
  const filteredApps = androidApps.filter(app => filter === 'all' || app.tech === filter);

  return (
    <>
      <SEO
        title="Android Apps"
        description="Explore my Android applications built for fun, including unit converters, games, and educational tools."
        url="https://alexis-carbillet.com/projects/android"
      />
      <Navbar />
      <section className="section" style={{ marginTop: '50px' }}>
        <div className="container" style={{ padding: '2rem' }}>
          <h3 className="title is-3">{t("projects.androidApps")}</h3>
          <p className="subtitle is-6">{t("projects.desc.android.description")}</p>

          {/* Filter Buttons using Bulma classes */}
          <div className="buttons" style={{ marginBottom: '2rem' }}>
            <button
              className={`button ${filter === 'all' ? 'is-dark' : 'is-light'}`}
              onClick={() => setFilter('all')}
            >
              {t("filters.all")}
            </button>
            <button
              className={`button ${filter === 'android' ? 'is-dark' : 'is-light'}`}
              onClick={() => setFilter('android')}
            >
              {t("filters.androidNative")}
            </button>
            <button
              className={`button ${filter === 'flutter' ? 'is-dark' : 'is-light'}`}
              onClick={() => setFilter('flutter')}
            >
              {t("filters.flutter")}
            </button>
          </div>

          <div className="columns is-multiline">
            {filteredApps.map((item, idx) => (
              <div className="column is-one-third-tablet is-half-mobile" key={idx}>
                <div className="card">
                  <div className="card-content">
                    <p className="title" style={{ wordBreak: 'normal' }}>
                      {item.title}
                      {item.archived && (
                        <span className="tag is-warning is-light is-small" style={{ marginLeft: '10px', verticalAlign: 'middle' }}>
                          {t("badges.archived")}
                        </span>
                      )}
                    </p>
                    {item.descriptionKey && <p className="subtitle is-6">{t(item.descriptionKey)}</p>}
                    {item.url && (
                      <a className="button is-primary is-outlined" href={item.url} target="_blank" rel="noopener noreferrer">
                        {t("buttons.website")}
                      </a>
                    )}
                    {item.url2 && (
                      <a className="button is-info is-outlined" href={item.url2} target="_blank" rel="noopener noreferrer" style={item.url ? { marginLeft: '10px' } : undefined}>
                        {t("buttons.github")}
                      </a>
                    )}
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