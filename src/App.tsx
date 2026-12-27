import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppFloat } from './components/WhatsAppFloat';
import { PAGE_SEO, type PageRoute } from './data/siteContent';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { ServicesPage } from './pages/ServicesPage';
import type { EnquiryType } from './types/enquiry';

function parseHashRoute(): { route: PageRoute; sectionHash?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pathPart, sectionHash] = raw.split('#');
  const clean = pathPart.toLowerCase().trim();

  const valid: Record<string, PageRoute> = {
    '': 'home',
    home: 'home',
    about: 'about',
    services: 'services',
    industries: 'industries',
    contact: 'contact',
    admin: 'admin',
    privacy: 'privacy',
    terms: 'terms',
  };

  return {
    route: valid[clean] || 'home',
    sectionHash: sectionHash || undefined,
  };
}

export default function App() {
  const [activeRoute, setActiveRoute] = useState<PageRoute>(() => parseHashRoute().route);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Employer');

  const navigate = useCallback(
    (
      route: PageRoute,
      options?: { enquiryType?: EnquiryType; hash?: string }
    ) => {
      if (options?.enquiryType) {
        setEnquiryType(options.enquiryType);
      }

      setActiveRoute(route);

      const nextHash =
        route === 'home'
          ? '#/'
          : `#/${route}${options?.hash ? `#${options.hash}` : ''}`;

      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }

      if (options?.hash) {
        window.setTimeout(() => {
          const target = document.getElementById(options.hash!);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      const parsed = parseHashRoute();
      setActiveRoute(parsed.route);
      if (parsed.sectionHash) {
        window.setTimeout(() => {
          document.getElementById(parsed.sectionHash!)?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('popstate', handleHashChange);
    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('popstate', handleHashChange);
    };
  }, []);

  // Update per-page SEO title and meta description
  useEffect(() => {
    const seo = PAGE_SEO[activeRoute];
    document.title = seo.title;

    const updateMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', 'name', 'description', seo.description);
    updateMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
    updateMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
    updateMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
    updateMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
  }, [activeRoute]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1E293B]">
      <Header activeRoute={activeRoute} onNavigate={navigate} />

      <main className="flex-1">
        {activeRoute === 'home' && <HomePage onNavigate={navigate} />}
        {activeRoute === 'about' && <AboutPage onNavigate={navigate} />}
        {activeRoute === 'services' && <ServicesPage />}
        {activeRoute === 'industries' && <IndustriesPage />}
        {activeRoute === 'contact' && <ContactPage enquiryType={enquiryType} />}
        {activeRoute === 'admin' && <AdminPage onNavigate={navigate} />}
        {activeRoute === 'privacy' && <PrivacyPolicyPage onNavigate={navigate} />}
        {activeRoute === 'terms' && <TermsPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />
      {activeRoute !== 'admin' && <WhatsAppFloat />}
    </div>
  );
}
