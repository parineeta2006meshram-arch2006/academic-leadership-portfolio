import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ChartsSection } from './components/ChartsSection';
import { ContactSection } from './components/ContactSection';
import { ContributionsSection } from './components/ContributionsSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { EditorTab, ProfileEditorDrawer } from './components/ProfileEditorDrawer';
import { loadProfileData, ProfileData, resetProfileData, saveProfileData } from './data/profileData';

const THEME_STORAGE_KEY = 'academic-profile-theme';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  const [profile, setProfile] = useState<ProfileData>(() => loadProfileData());
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('identity');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const openEditorAt = (tab: EditorTab = 'identity') => {
    setEditorTab(tab);
    setEditorOpen(true);
  };

  const handleSaveProfile = (updated: ProfileData) => {
    setProfile(updated);
    saveProfileData(updated);
  };

  const handleResetProfile = () => {
    const fresh = resetProfileData();
    setProfile(fresh);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-white text-[#141C2B] transition-colors duration-200 dark:bg-[#09111E] dark:text-[#F1F5F9]">
        <Navbar
          initials={profile.initials}
          brandTitle="Academic Leadership"
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenEditor={() => openEditorAt('identity')}
        />

        <main>
          <HeroSection profile={profile} onOpenEditor={() => openEditorAt('identity')} />
          <AboutSection profile={profile} onOpenEditor={(tab) => openEditorAt(tab ?? 'credentials')} />
          <LeadershipSection />
          <AchievementsSection
            metrics={profile.metrics}
            onOpenMetricsEditor={() => openEditorAt('metrics')}
          />
          <ExpertiseSection />
          <ContributionsSection initiatives={profile.initiatives} />
          <ChartsSection
            annualRecords={profile.annualRecords}
            focusAllocations={profile.focusAllocations}
            onOpenChartsEditor={() => openEditorAt('charts')}
          />
          <ContactSection profile={profile} onOpenContactEditor={() => openEditorAt('contact')} />
        </main>

        <Footer leaderName={profile.fullName} institution={profile.institution} />

        {editorOpen && (
          <ProfileEditorDrawer
            isOpen={editorOpen}
            initialTab={editorTab}
            profile={profile}
            onClose={() => setEditorOpen(false)}
            onSave={handleSaveProfile}
            onReset={handleResetProfile}
          />
        )}
      </div>
    </MotionConfig>
  );
}
