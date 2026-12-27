import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  type PageRoute,
  SERVICES,
} from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (
    route: PageRoute,
    options?: { enquiryType?: 'Employer' | 'Job Seeker'; hash?: string }
  ) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const quickLinks: { label: string; route: PageRoute }[] = [
    { label: 'Home', route: 'home' },
    { label: 'About Us', route: 'about' },
    { label: 'Our Services', route: 'services' },
    { label: 'Industries We Serve', route: 'industries' },
    { label: 'Contact Us', route: 'contact' },
  ];

  const handleRoute = (
    route: PageRoute,
    options?: { enquiryType?: 'Employer' | 'Job Seeker'; hash?: string }
  ) => {
    onNavigate(route, options);
  };

  return (
    <footer className="bg-[#0B1F3A] text-slate-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-5">
            <BrandMark inverted />
            <p className="text-sm font-medium text-sky-300">{COMPANY_INFO.tagline}</p>
            <p className="text-sm leading-relaxed text-slate-300 max-w-sm">
              We provide blue-collar and white-collar staffing and recruitment solutions across
              multiple industries.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.route}>
                  <a
                    href={`#/${link.route === 'home' ? '' : link.route}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleRoute(link.route);
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold text-white mb-4">Our Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#/services#${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleRoute('services', { hash: service.id });
                    }}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-sm font-semibold text-white">Office Address</h3>
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-sm text-slate-300 hover:text-white transition-colors leading-relaxed"
            >
              <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
              <span>
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
                <br />
                {COMPANY_INFO.addressLine3}
              </span>
            </a>

            <div className="space-y-2 pt-1 text-sm">
              <a
                href={COMPANY_INFO.phoneHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={COMPANY_INFO.emailHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>{COMPANY_INFO.emailDisplay}</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Multifix Carrier Recruitment, I would like to enquire about your staffing and recruitment services.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#EA580C] shrink-0" />
                <span>WhatsApp Enquiry ({COMPANY_INFO.phoneDisplay})</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>{COMPANY_INFO.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="#/privacy"
              onClick={(e) => {
                e.preventDefault();
                handleRoute('privacy');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Privacy Policy
            </a>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <a
              href="#/terms"
              onClick={(e) => {
                e.preventDefault();
                handleRoute('terms');
              }}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              Terms &amp; Conditions
            </a>
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
            <a
              href="#/admin"
              onClick={(e) => {
                e.preventDefault();
                handleRoute('admin');
              }}
              className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white transition-colors whitespace-nowrap"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              Admin Enquiries
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
