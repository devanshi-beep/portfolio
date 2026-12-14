import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../sections/HeroSection';
import AboutSection from '../sections/AboutSection';
import SkillsSection from '../sections/SkillsSection';
import ProjectsSection from '../sections/ProjectsSection';
import EducationSection from '../sections/EducationSection';
import ExperienceSection from '../sections/ExperienceSection';
import AchievementsSection from '../sections/AchievementsSection';
import ContactSection from '../sections/ContactSection';
import { scrollToSection } from '../utils/scroll';

/**
 * HomePage
 * Composes all portfolio sections vertically.
 * Handles smooth scroll when returning from subpages like /projects/:slug.
 */
export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo;
    if (!targetId) return;

    const timer = setTimeout(() => {
      scrollToSection(targetId);
    }, 60);

    return () => clearTimeout(timer);
  }, [location.state]);

  return (
    <main id="main-content" className="main-content">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ExperienceSection />
      <AchievementsSection />
      <ContactSection />
    </main>
  );
}
