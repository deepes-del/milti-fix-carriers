import { ArrowRight, Check } from 'lucide-react';
import {
  COMPANY_INFO,
  CORE_VALUES,
  IMAGES,
  MISSION_POINTS,
  type PageRoute,
} from '../data/siteContent';
import { SafeImage } from '../components/SafeImage';

interface AboutPageProps {
  onNavigate: (
    route: PageRoute,
    options?: { enquiryType?: 'Employer' | 'Job Seeker'; hash?: string }
  ) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-semibold text-sky-300 tracking-wide">About Us</p>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold leading-tight max-w-3xl">
            Your Workforce Partner. Your Business Growth Partner.
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Multifix Carrier Recruitment is a professional staffing and recruitment company focused
            on connecting businesses with the right talent.
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 space-y-5 flex flex-col justify-center">
              <p className="text-xs font-semibold text-[#0284C7] tracking-wide">Who We Are</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] leading-tight">
                Practical Recruitment Aligned With Your Business Objectives
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                We provide recruitment solutions for organizations looking for frontline workers,
                skilled manpower, experienced executives and professional employees.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our services cover multiple industries, including e-commerce, logistics,
                manufacturing, retail, corporate and other business sectors.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                We understand that every organization has unique hiring requirements. Therefore, we
                focus on providing recruitment solutions that align with each client&apos;s
                workforce needs and business objectives.
              </p>
            </div>

            <div className="lg:col-span-6 overflow-hidden rounded-lg border border-slate-200 min-h-[280px]">
              <SafeImage
                src={IMAGES.officeLobby}
                alt="Contemporary reception lounge at Multifix Carrier Recruitment in Bengaluru"
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-[#F6F8FB] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 bg-[#0B1F3A] text-white rounded-lg p-8 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-sky-300 tracking-wide">Our Vision</p>
              <h2 className="text-2xl font-bold leading-snug text-white">
                To become a trusted and recognized staffing and recruitment partner by connecting
                businesses with the right talent and creating meaningful employment opportunities.
              </h2>
            </div>
            <p className="text-sm text-slate-300 pt-6 border-t border-white/15">
              Headquartered in BTM Layout, Bengaluru, Karnataka.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-8 sm:p-10 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#0284C7] tracking-wide">Our Mission</p>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                How We Serve Clients and Candidates
              </h2>
            </div>
            <ul className="divide-y divide-slate-100">
              {MISSION_POINTS.map((item) => (
                <li key={item} className="flex items-start gap-3.5 py-4">
                  <span className="mt-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-orange-50 text-[#EA580C] shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-base text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-[#0284C7] tracking-wide">Our Core Values</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Principles That Guide Every Placement
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {CORE_VALUES.map((value, idx) => (
              <div
                key={value.title}
                className="p-6 bg-[#F6F8FB] border border-slate-200 rounded-lg space-y-3"
              >
                <span className="text-xs font-semibold text-[#EA580C] tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="text-lg font-semibold text-[#0B1F3A]">{value.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-base font-medium text-[#0B1F3A]">
              Ready to discuss your hiring needs or career goals with our team?
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.jobsPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors"
              >
                Hire Talent
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="min-h-11 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors cursor-pointer"
              >
                Explore Services
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
