import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  COMPANY_INFO,
  IMAGES,
  type PageRoute,
  SERVICES,
  WHY_CHOOSE_POINTS,
} from '../data/siteContent';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (
    route: PageRoute,
    options?: { enquiryType?: 'Employer' | 'Job Seeker'; hash?: string }
  ) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#0B1F3A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-medium text-sky-300 tracking-wide">
                {COMPANY_INFO.category} · Bengaluru, India
              </p>

              <h1 className="text-[clamp(2.15rem,3.6vw,3.35rem)] font-bold leading-[1.12] tracking-tight text-white">
                Building Stronger Workforces. Connecting Businesses with the Right Talent.
              </h1>

              <p className="text-lg font-medium text-slate-200 leading-snug max-w-xl">
                Your Trusted Partner for Blue-Collar and White-Collar Staffing &amp; Recruitment
                Solutions.
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                At Multifix Carrier Recruitment, we understand that people are the foundation of
                every successful business. We provide reliable, efficient and scalable recruitment
                solutions to help companies build strong and productive teams.
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                From frontline operational employees to experienced corporate professionals, we
                connect businesses with the right talent at the right time.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={COMPANY_INFO.jobsPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-11 px-6 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Hire Talent
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.jobsPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 min-h-11 px-6 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  Find a Job
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center min-h-11 px-4 py-3 text-sm font-medium text-sky-300 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full overflow-hidden rounded-lg border border-white/12 bg-[#132E52] min-h-[280px] sm:min-h-[360px] lg:min-h-[460px]">
                <SafeImage
                  src={IMAGES.heroTeam}
                  alt="Multifix Carrier Recruitment team coordinating workforce placements in a sunlit Bengaluru office"
                  className="w-full h-full object-cover"
                  priority
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071529]/80 via-[#071529]/30 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-4 text-xs text-white/90">
                  <span>{COMPANY_INFO.tagline}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Multifix Carrier Recruitment */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6 overflow-hidden rounded-lg border border-slate-200 min-h-[280px]">
              <SafeImage
                src={IMAGES.officeLobby}
                alt="Multifix Carrier Recruitment corporate reception lounge in BTM Layout, Bengaluru"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
                About Multifix Carrier Recruitment
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] leading-tight">
                Dedicated Staffing &amp; Workforce Solutions Across Multiple Industries
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Multifix Carrier Recruitment is a dedicated staffing and recruitment company
                committed to delivering workforce solutions across multiple industries.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                We specialize in blue-collar staffing, white-collar recruitment, bulk hiring,
                permanent recruitment and contract staffing.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Our recruitment approach focuses on understanding client requirements, sourcing
                suitable candidates, screening talent and supporting the hiring process. We aim to
                build long-term partnerships with businesses through professional recruitment
                services, reliability and commitment.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#EA580C] transition-colors cursor-pointer"
                >
                  Learn more about our vision and values
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Core Services — Asymmetric Bento Layout */}
      <section className="py-20 bg-[#F6F8FB] border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#0284C7] tracking-wide">Our Core Services</p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                Complete Recruitment Support for Operations and Corporate Teams
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#EA580C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              View all services
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {SERVICES.map((service, index) => {
              const isFeatured = index < 2;
              const colSpan = isFeatured ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <article
                  key={service.id}
                  onClick={() => onNavigate('services', { hash: service.id })}
                  className={`${colSpan} group bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col cursor-pointer hover:border-[#0B1F3A]/40 transition-colors`}
                >
                  {service.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-slate-100">
                      <SafeImage
                        src={service.image}
                        alt={service.imageAlt || service.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-5">
                    <div className="space-y-2.5">
                      <span className="text-xs font-semibold text-[#EA580C] tabular-nums">
                        {service.number}.
                      </span>
                      <h3 className="text-xl font-semibold text-[#0B1F3A] group-hover:text-[#0284C7] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0B1F3A] group-hover:text-[#EA580C] transition-colors">
                      Explore details
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Multifix Carrier Recruitment */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
                Why Choose Multifix Carrier Recruitment?
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A] leading-tight">
                A Dependable Partner Built Around Your Workforce Requirements
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every business operates on different timelines, skill profiles, and hiring volumes.
                We focus on practical sourcing, careful screening, and responsive coordination for
                every mandate.
              </p>
              <div className="pt-2 overflow-hidden rounded-lg border border-slate-200">
                <SafeImage
                  src={IMAGES.retailTeam}
                  alt="Customer-facing retail associates and store team assisting shoppers"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200 border-t border-b border-slate-200 lg:mt-8">
              {WHY_CHOOSE_POINTS.map((point, idx) => (
                <div key={point} className="flex items-start gap-4 py-5">
                  <span className="mt-0.5 flex items-center justify-center w-6 h-6 rounded-full bg-sky-50 text-[#0284C7] shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <div className="flex-1 flex items-baseline justify-between gap-4">
                    <p className="text-base font-medium text-[#0B1F3A]">{point}</p>
                    <span className="hidden sm:inline text-xs text-slate-400 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="py-16 sm:py-20 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2.5 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Let&apos;s Build Your Workforce Together.
            </h2>
            <p className="text-base text-slate-300">
              Partner with Multifix Carrier Recruitment for dependable staffing and recruitment
              solutions.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={COMPANY_INFO.jobsPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-11 px-6 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap"
            >
              Hire Talent
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Multifix Carrier Recruitment, I would like to discuss our hiring requirements.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-11 px-5 py-3 text-sm font-semibold text-white border border-white/30 hover:bg-white/10 rounded-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Enquiry
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
