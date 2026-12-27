import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, type PageRoute } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (
    route: PageRoute,
    options?: { enquiryType?: 'Employer' | 'Job Seeker'; hash?: string }
  ) => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'about', label: 'About' },
  { route: 'services', label: 'Services' },
  { route: 'industries', label: 'Industries' },
  { route: 'contact', label: 'Contact' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (route: PageRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-18 flex items-center justify-between gap-8">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLink('home');
          }}
          className="whitespace-nowrap shrink-0 focus-visible:outline-[#0284C7]"
          aria-label="Multifix Carrier Recruitment Home"
        >
          <BrandMark />
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <a
                key={item.route}
                href={`#/${item.route === 'home' ? '' : item.route}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLink(item.route);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#0B1F3A] font-semibold'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#EA580C]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <a
            href={COMPANY_INFO.jobsPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Hire Talent
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0B1F3A] hover:bg-slate-100 transition-colors cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-5 pt-3 pb-6">
          <nav className="flex flex-col" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={`#/${item.route === 'home' ? '' : item.route}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLink(item.route);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`py-3.5 text-base font-medium border-b border-slate-100 transition-colors ${
                    isActive ? 'text-[#EA580C] font-semibold' : 'text-[#0B1F3A]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-5 grid grid-cols-2 gap-3">
              <a
                href={COMPANY_INFO.jobsPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors"
              >
                Hire Talent
              </a>
              <a
                href={COMPANY_INFO.jobsPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center justify-center min-h-11 px-4 py-2.5 text-sm font-semibold text-[#0B1F3A] border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors"
              >
                Find a Job
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
