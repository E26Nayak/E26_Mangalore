import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroExpandingReel } from './components/HeroExpandingReel';
import { MilestonesSection } from './components/MilestonesSection';
import { StoryHorizontalSection } from './components/StoryHorizontalSection';
import { BrandsMarqueeSection } from './components/BrandsMarqueeSection';
import { FeaturedWorkStackSection } from './components/FeaturedWorkStackSection';
import { OurWorkPage } from './components/OurWorkPage';
import { ReadyToScaleSection } from './components/ReadyToScaleSection';
import { WhatWeDeliverSection } from './components/WhatWeDeliverSection';
import { RecognitionDeckSection } from './components/RecognitionDeckSection';
import { LocationsSection } from './components/LocationsSection';
import { VisibilitySpreadSection } from './components/VisibilitySpreadSection';
import { WhyChooseE26Section } from './components/WhyChooseE26Section';
import { ServicesPage } from './components/ServicesPage';
import { ContactPage } from './components/ContactPage';
import { CareersPage } from './components/CareersPage';
import { TrainingPage } from './components/TrainingPage';
import { SiteFooter } from './components/SiteFooter';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CaseStudy } from './data/e26Data';
import { SERVICE_CATEGORIES } from './data/servicesData';
import { SchoolId, TRAINING_SCHOOLS } from './data/careersData';
import { BlogsPage } from './components/BlogsPage';
import { SuccessStoryPage } from './components/SuccessStoryPage';
import { InternshipPage } from './components/InternshipPage';
import { AboutPage } from './components/AboutPage';
import { HiringPage } from './components/HiringPage';
import { PosterPopup } from './components/PosterPopup';

interface AppRoute {
  view: 'home' | 'services' | 'careers' | 'training' | 'hiring' | 'contact' | 'blogs' | 'success-story' | 'about' | 'our-work';
  slug: string | null;
  school?: SchoolId | null;
  careersFocus?: 'internship' | 'hiring' | null;
  contactService?: string;
}

const parseHashRoute = (hash: string): AppRoute => {
  if (hash === '#/our-work' || hash === '#/our-work/') {
    return { view: 'our-work', slug: null };
  }
  if (hash === '#/about' || hash === '#/about/') {
    return { view: 'about', slug: null };
  }
  if (hash === '#/success-story' || hash === '#/success-story/') {
    return { view: 'success-story', slug: null };
  }
  if (hash === '#/blogs' || hash === '#/blogs/' || hash.startsWith('#/blogs?')) {
    return { view: 'blogs', slug: null };
  }
  if (hash === '#/contact' || hash === '#/contact/') {
    return { view: 'contact', slug: null };
  }
  if (hash === '#/careers/training' || hash === '#/careers/training/') {
    return { view: 'training', slug: null, school: null };
  }
  if (hash.startsWith('#/careers/training/')) {
    const rawSchool = hash.slice('#/careers/training/'.length).replace(/\/+$/, '') as SchoolId;
    const valid = TRAINING_SCHOOLS.some((s) => s.id === rawSchool);
    return { view: 'training', slug: null, school: valid ? rawSchool : null };
  }
  if (hash === '#/careers/internship') {
    return { view: 'careers', slug: null, careersFocus: 'internship' };
  }
  if (hash === '#/careers/hiring') {
    return { view: 'hiring', slug: null };
  }
  if (hash === '#/careers' || hash === '#/careers/') {
    return { view: 'careers', slug: null, careersFocus: null };
  }
  if (hash === '#/services' || hash === '#/services/') {
    return { view: 'services', slug: null };
  }
  if (hash.startsWith('#/services/')) {
    const rawSlug = hash.slice('#/services/'.length).replace(/\/+$/, '');
    const valid = SERVICE_CATEGORIES.some((c) => c.slug === rawSlug);
    return { view: 'services', slug: valid ? rawSlug : null };
  }
  return { view: 'home', slug: null };
};

export function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseHashRoute(window.location.hash)
  );
  const [isFullscreenReel, setIsFullscreenReel] = useState(false);
  const [isReadySectionActive, setIsReadySectionActive] = useState(false);
  const [isDeliverDarkActive, setIsDeliverDarkActive] = useState(false);
  const [isRecognitionDarkActive, setIsRecognitionDarkActive] = useState(false);
  const [isLocationsWhiteActive, setIsLocationsWhiteActive] = useState(false);
  const [isVisibilityDarkActive, setIsVisibilityDarkActive] = useState(false);
  const [isFooterDarkActive, setIsFooterDarkActive] = useState(false);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);

  const skipHashScrollRef = React.useRef(false);

  const resetDarkFlags = () => {
    setIsFullscreenReel(false);
    setIsReadySectionActive(false);
    setIsDeliverDarkActive(false);
    setIsRecognitionDarkActive(false);
    setIsLocationsWhiteActive(false);
    setIsVisibilityDarkActive(false);
  };

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash;
      const next = parseHashRoute(hash);
      setRoute(next);

      if (skipHashScrollRef.current) {
        skipHashScrollRef.current = false;
        return;
      }

      if (next.view === 'services') {
        resetDarkFlags();
        if (next.slug) {
          window.setTimeout(() => {
            document
              .getElementById('valued-services')
              ?.scrollIntoView({ behavior: 'smooth' });
          }, 90);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (next.view === 'careers' || next.view === 'training') {
        resetDarkFlags();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (next.view === 'home' && hash && !hash.startsWith('#/')) {
        const targetId = hash.slice(1);
        window.setTimeout(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateToServices = (
    slug: string | null,
    scrollMode?: 'top' | 'directory'
  ) => {
    const targetHash = slug ? `#/services/${slug}` : '#/services';
    if (window.location.hash !== targetHash) {
      skipHashScrollRef.current = true;
      window.location.hash = targetHash;
    }
    setRoute({ view: 'services', slug });
    resetDarkFlags();

    if (scrollMode === 'top') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else if (scrollMode === 'directory') {
      window.setTimeout(() => {
        document
          .getElementById('valued-services')
          ?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    }
  };

  const navigateToCareers = (focus?: 'internship' | 'hiring' | null) => {
    const targetHash = focus ? `#/careers/${focus}` : '#/careers';
    if (window.location.hash !== targetHash) {
      skipHashScrollRef.current = true;
      window.location.hash = targetHash;
    }
    setRoute({ view: 'careers', slug: null, careersFocus: focus ?? null });
    resetDarkFlags();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateToHiring = () => {
    const targetHash = '#/careers/hiring';
    if (window.location.hash !== targetHash) {
      skipHashScrollRef.current = true;
      window.location.hash = targetHash;
    }
    setRoute({ view: 'hiring', slug: null });
    resetDarkFlags();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateToTraining = (school?: SchoolId | null) => {
    const targetHash = school ? `#/careers/training/${school}` : '#/careers/training';
    if (window.location.hash !== targetHash) {
      skipHashScrollRef.current = true;
      window.location.hash = targetHash;
    }
    setRoute({ view: 'training', slug: null, school: school ?? null });
    resetDarkFlags();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const navigateHomeAndScroll = (sectionId?: string) => {
    const targetHash = sectionId ? `#${sectionId}` : '#hero';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute({ view: 'home', slug: null });

    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 90);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavbarAction = (key: string) => {
    if (key === 'home') {
      navigateHomeAndScroll();
      return;
    }
    if (key === 'services') {
      navigateToServices(null, 'top');
      return;
    }
    if (key.startsWith('service:')) {
      const slug = key.slice('service:'.length);
      navigateToServices(slug, 'directory');
      return;
    }
    if (key === 'careers') {
      navigateToCareers(null);
      return;
    }
    if (key === 'our-work') {
      window.location.hash = '#/our-work';
      setRoute({ view: 'our-work', slug: null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (key === 'about') {
      window.location.hash = '#/about';
      setRoute({ view: 'about', slug: null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (key === 'contacts' || key === 'start-a-build') {
      window.location.hash = '#/contact';
      setRoute({ view: 'contact', slug: null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (key === 'blogs') {
      window.location.hash = '#/blogs';
      setRoute({ view: 'blogs', slug: null });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activeRouteKey =
    route.view === 'services'
      ? route.slug
        ? `service:${route.slug}`
        : 'services'
      : route.view === 'careers' || route.view === 'training'
      ? 'careers'
      : route.view === 'about'
      ? 'about'
      : '';

  const hideNavbar =
    route.view === 'training' ||
    (route.view === 'careers' && route.careersFocus === 'internship') ||
    (route.view === 'home' &&
      (isFullscreenReel ||
        isReadySectionActive ||
        (isLocationsWhiteActive && isRecognitionDarkActive)));

  const darkNavbar =
    route.view === 'services' || route.view === 'careers'
      ? isFooterDarkActive
      : route.view === 'training'
      ? true
      : isVisibilityDarkActive ||
        isFooterDarkActive ||
        ((isDeliverDarkActive || isRecognitionDarkActive) && !isLocationsWhiteActive);

  return (
    <div
      className={`min-h-screen transition-colors duration-200 ${
        hideNavbar || darkNavbar ? 'bg-black text-white' : 'bg-white text-zinc-950'
      }`}
    >
      {route.view !== 'training' && !(route.view === 'careers' && route.careersFocus === 'internship') && (
        <Navbar
          onAction={handleNavbarAction}
          activeRouteKey={activeRouteKey}
          hidden={hideNavbar}
          dark={darkNavbar}
        />
      )}

      {route.view === 'training' ? (
        <main>
          <TrainingPage
            initialSchool={route.school ?? null}
            onSelectSchoolRoute={(school) => {
              const targetHash = school ? `#/careers/training/${school}` : '#/careers/training';
              if (window.location.hash !== targetHash) {
                skipHashScrollRef.current = true;
                window.location.hash = targetHash;
              }
              setRoute({ view: 'training', slug: null, school });
            }}
            onBackToCareers={() => navigateToCareers(null)}
            onNavigateHiring={() => navigateToCareers('hiring')}
          />
        </main>
      ) : route.view === 'careers' && route.careersFocus === 'internship' ? (
        <InternshipPage
          onBackToCareers={() => {
            window.location.hash = '#/careers';
            setRoute({ view: 'careers', slug: null, careersFocus: null });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : route.view === 'hiring' ? (
        <main>
          <HiringPage
            onBackToCareers={() => navigateToCareers(null)}
            onOpenTraining={() => navigateToTraining(null)}
            onOpenContact={() => {
              window.location.hash = '#/contact';
              setRoute({ view: 'contact', slug: null });
              resetDarkFlags();
              window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            }}
          />
        </main>
      ) : route.view === 'careers' ? (
        <main>
          <CareersPage
            initialFocus={route.careersFocus ?? null}
            onOpenTraining={(school) => navigateToTraining(school ?? null)}
            onOpenHiring={navigateToHiring}
            onBackHome={() => navigateHomeAndScroll()}
          />
        </main>
      ) : route.view === 'success-story' ? (
        <SuccessStoryPage />
      ) : route.view === 'blogs' ? (
        <BlogsPage />
      ) : route.view === 'our-work' ? (
        <OurWorkPage onBackHome={() => navigateHomeAndScroll()} />
      ) : route.view === 'about' ? (
        <main>
          <AboutPage
            onBackHome={() => navigateHomeAndScroll()}
            onNavigateContact={() => {
              window.location.hash = '#/contact';
              setRoute({ view: 'contact', slug: null });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateCareers={() => navigateToCareers(null)}
            onNavigateWork={() => navigateHomeAndScroll('featured-work')}
          />
        </main>
      ) : route.view === 'contact' ? (
        <main>
          <ContactPage
            initialService={route.contactService}
            onBackHome={() => navigateHomeAndScroll()}
          />
        </main>
      ) : route.view === 'services' ? (
        <main>
          <ServicesPage
            selectedSlug={route.slug}
            onSelectService={(slug) => navigateToServices(slug, 'top')}
            onBackHome={() => navigateHomeAndScroll()}
            onSelectCaseStudy={(study) => setSelectedStudy(study)}
            onOpenContact={(service) => {
              window.location.hash = '#/contact';
              setRoute({ view: 'contact', slug: null, contactService: service });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </main>
      ) : (
        <main>
          <HeroExpandingReel onFullscreenChange={setIsFullscreenReel} />
          <MilestonesSection />
          <StoryHorizontalSection />
          <BrandsMarqueeSection />
          <FeaturedWorkStackSection darkBg={isReadySectionActive} />
          <ReadyToScaleSection onActiveChange={setIsReadySectionActive} />
          <WhatWeDeliverSection
            onDarkActiveChange={setIsDeliverDarkActive}
            onSelectCaseStudy={(study) => setSelectedStudy(study)}
          />
          <RecognitionDeckSection
            onDarkActiveChange={setIsRecognitionDarkActive}
            lightBg={isLocationsWhiteActive}
          />
          <WhyChooseE26Section />
          <LocationsSection
            onWhiteActiveChange={setIsLocationsWhiteActive}
            darkBelow={isVisibilityDarkActive}
          />
          <VisibilitySpreadSection
            onDarkActiveChange={setIsVisibilityDarkActive}
            onSelectCaseStudy={(study) => setSelectedStudy(study)}
          />
        </main>
      )}

      <SiteFooter onDarkActiveChange={setIsFooterDarkActive} indigo={route.view === 'training'} />

      <CaseStudyModal
        study={selectedStudy}
        onClose={() => setSelectedStudy(null)}
        onConsult={() => {
          const el = document.getElementById('footer');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
      />
      <PosterPopup />
    </div>
  );
}

export default App;
