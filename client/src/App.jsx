import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import ScrollToTop from './components/ScrollToTop';
import Footer from './sections/Footer';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="site-shell">
          <AmbientBackground />
          <CustomCursor />

          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>

          <Navbar />

          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>

          <Footer />
          <ScrollToTop />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}
