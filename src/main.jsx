import React from 'react';
import ReactDOM from 'react-dom/client';
// Changed BrowserRouter to HashRouter here
import { HashRouter, Routes, Route } from 'react-router-dom';

import App from './App.jsx';
import ProjectsAndroid from './ProjectsAndroid.jsx';
import ProjectsDocker from './ProjectsDocker.jsx';
import ProjectsFirefox from './ProjectsFirefox.jsx';
import ProjectsVSCode from './ProjectsVSCode.jsx';
import ProjectsScripts from './ProjectsScripts.jsx';
import ProjectsHelm from './ProjectsHelm.jsx';
import ProjectsAINewsletter from './ProjectsAINewsletter.jsx';
import ProjectsInvestTools from './ProjectsInvestTools.jsx';
import ProjectsHomelab from './ProjectsHomelab.jsx';
import ProjectsHomelabCategory from './ProjectsHomelabCategory.jsx';
import ProjectsArchive from './ProjectsArchive.jsx';
import ProjectsDevOps from './ProjectsDevOps.jsx';
import ProjectsAI from './ProjectsAI.jsx';
import Teaching from './Teaching.jsx';
import TrainingCKA from './TrainingCKA.jsx';
import TrainingLinux from './TrainingLinux.jsx';
import PodcastsAI from './PodcastsAI.jsx';
import PodcastsCloud from './Podcastscloud.jsx';
import Certifications from './Certifications.jsx';
import Diplomas from './Diplomas.jsx';
import Websites from './Websites.jsx';
import Podcasts from './Podcasts.jsx';
import Education from './Education.jsx';
import Projects from './Projects.jsx';
import Killercoda from './Killercoda.jsx';
import Consulting from './Consulting.jsx';
import Resume from './Resume.jsx';
import Footer from './components/Footer.jsx';

import './index.css';
import 'bulma/css/bulma.min.css';

// Import i18n configuration
import './i18n';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Swapped BrowserRouter wrapper to HashRouter */}
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/consulting" element={<Consulting />} />
        <Route path="/training/cka" element={<TrainingCKA />} />
        <Route path="/training/linux" element={<TrainingLinux />} />
        <Route path="/projects/android" element={<ProjectsAndroid />} />
        <Route path="/projects/docker" element={<ProjectsDocker />} />
        <Route path="/projects/firefox" element={<ProjectsFirefox />} />
        <Route path="/projects/vscode" element={<ProjectsVSCode />} />
        <Route path="/projects/scripts" element={<ProjectsScripts />} />
        <Route path="/projects/helm" element={<ProjectsHelm />} />
        <Route path="/projects/ai-newsletter" element={<ProjectsAINewsletter />} />
        <Route path="/projects/invest-tools" element={<ProjectsInvestTools />} />
        <Route path="/projects/homelab" element={<ProjectsHomelab />} />
        <Route path="/projects/homelab/:category" element={<ProjectsHomelabCategory />} />
        <Route path="/projects/archive" element={<ProjectsArchive />} />
        <Route path="/projects/devops" element={<ProjectsDevOps />} />
        <Route path="/projects/ai" element={<ProjectsAI />} />
        <Route path="/teaching" element={<Teaching />} />
        <Route path="/teaching/killercoda" element={<Killercoda />} />
        <Route path="/teaching/podcasts" element={<Podcasts />} />
        <Route path="/diplomas" element={<Diplomas />} />
        <Route path="/certifications" element={<Certifications />} />
        <Route path="/ai-podcasts" element={<PodcastsAI />} />
        <Route path="/cloud-podcasts" element={<PodcastsCloud />} />
        <Route path="/websites" element={<Websites />} />
        <Route path="/podcasts" element={<Podcasts />} />
        <Route path="/education" element={<Education />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/killercoda" element={<Killercoda />} />
      </Routes>
      <Footer />
    </HashRouter>
  </React.StrictMode>
);