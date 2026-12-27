import {
  ArrowRight,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { buildWhatsAppUrl, COMPANY_INFO } from '../data/siteContent';
import { EnquiryForm } from '../components/EnquiryForm';
import type { EnquiryType } from '../types/enquiry';

interface ContactPageProps {
  enquiryType: EnquiryType;
}

export function ContactPage({ enquiryType }: ContactPageProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-semibold text-sky-300 tracking-wide">Contact Us</p>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold leading-tight max-w-3xl">
            Let&apos;s Connect. Let&apos;s Build Your Workforce.
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Whether you are looking to hire 10 employees or 1,000 employees, Multifix Carrier
            Recruitment is ready to understand your requirements and support your hiring goals.
          </p>
        </div>
      </section>

      {/* Employer & Job Seeker Pathways */}
      <section className="bg-[#F6F8FB] border-b border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#EA580C]">For Employers</p>
              <h2 className="text-xl font-bold text-[#0B1F3A]">
                Looking for reliable manpower or professional talent?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Visit our hiring portal to post requirements and connect with suitable talent
                across industries.
              </p>
            </div>
            <div>
              <a
                href={COMPANY_INFO.jobsPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors"
              >
                Hire Talent
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-7 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0284C7]">For Job Seekers</p>
              <h2 className="text-xl font-bold text-[#0B1F3A]">
                Looking for your next career opportunity?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Visit our job portal to explore active employment opportunities across different
                industries.
              </p>
            </div>
            <div>
              <a
                href={COMPANY_INFO.jobsPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 text-sm font-semibold text-[#0B1F3A] border border-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white rounded-md transition-colors"
              >
                Find a Job
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Form + Contact Details */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#0B1F3A]">General Enquiry Form</h2>
              <p className="text-sm text-slate-600">
                Complete the form below for general questions or direct follow-up from our office.
              </p>
            </div>
            <EnquiryForm initialType={enquiryType} />
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#F6F8FB] border border-slate-200 rounded-lg p-7 space-y-6">
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-[#0B1F3A]">{COMPANY_INFO.name}</h2>
                <p className="text-sm text-slate-500">{COMPANY_INFO.category}</p>
              </div>

              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#EA580C] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A] mb-1">Office Address</p>
                    <p className="text-slate-600 leading-relaxed">
                      {COMPANY_INFO.addressLine1}
                      <br />
                      {COMPANY_INFO.addressLine2}
                      <br />
                      {COMPANY_INFO.addressLine3}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
                  <Phone className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A] mb-0.5">Contact Number</p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="text-slate-700 hover:text-[#EA580C] transition-colors tabular-nums"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
                  <Mail className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A] mb-0.5">Email Address</p>
                    <a
                      href={COMPANY_INFO.emailHref}
                      className="text-slate-700 hover:text-[#EA580C] transition-colors break-all"
                    >
                      {COMPANY_INFO.emailDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-4 border-t border-slate-200">
                  <Globe className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A] mb-0.5">Jobs &amp; Hiring Portal</p>
                    <a
                      href={COMPANY_INFO.websiteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0284C7] hover:text-[#EA580C] transition-colors break-all"
                    >
                      {COMPANY_INFO.websiteDisplay}
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Multifix Carrier Recruitment, I would like to connect regarding staffing or career opportunities.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1F3A] hover:bg-[#EA580C] rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Enquiry ({COMPANY_INFO.phoneDisplay})
                </a>
              </div>
            </div>

            {/* Office Location Card */}
            <div className="bg-[#0B1F3A] text-white rounded-lg p-7 space-y-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-sky-300">Location &amp; Directions</p>
                  <h3 className="text-lg font-semibold text-white">BTM Layout, Bengaluru</h3>
                </div>
                <MapPin className="w-5 h-5 text-[#EA580C] shrink-0" />
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">{COMPANY_INFO.fullAddress}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-10 px-4 py-2 text-xs font-semibold text-[#0B1F3A] bg-white hover:bg-sky-50 rounded-md transition-colors"
                >
                  Open in Google Maps
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href={COMPANY_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-10 px-4 py-2 text-xs font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Get Directions
                </a>
              </div>
            </div>
          </aside>
        </div>

        <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-16 pt-8 border-t border-slate-200 text-center">
          <p className="text-sm sm:text-base font-medium text-[#0B1F3A]">
            {COMPANY_INFO.closingStatement}
          </p>
        </div>
      </section>
    </div>
  );
}
