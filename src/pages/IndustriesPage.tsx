import { ArrowRight } from 'lucide-react';
import {
  COMPANY_INFO,
  INDUSTRIES,
  RECRUITMENT_STEPS,
} from '../data/siteContent';
import { SafeImage } from '../components/SafeImage';

export function IndustriesPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-4">
          <p className="text-xs font-semibold text-sky-300 tracking-wide">Industries We Serve</p>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold leading-tight max-w-3xl">
            Recruitment Solutions Across Multiple Industries
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            Every industry has unique workforce requirements. Multifix Carrier Recruitment
            understands these differences and works to deliver suitable manpower solutions.
          </p>
        </div>
      </section>

      {/* Industries List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {INDUSTRIES.map((industry, index) => {
              const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
              return (
                <article
                  key={industry.id}
                  className={`${spanClass} bg-[#F6F8FB] border border-slate-200 rounded-lg overflow-hidden flex flex-col`}
                >
                  {industry.image && (
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <SafeImage
                        src={industry.image}
                        alt={industry.imageAlt || industry.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 sm:p-7 flex flex-col flex-1 gap-5">
                    <div className="space-y-2">
                      <span className="text-xs font-semibold text-[#EA580C] tabular-nums">
                        {industry.number}.
                      </span>
                      <h2 className="text-xl font-bold text-[#0B1F3A]">{industry.title}</h2>
                      <p className="text-sm text-slate-600 leading-relaxed">{industry.summary}</p>
                    </div>

                    <div className="space-y-2.5 pt-2 mt-auto border-t border-slate-200">
                      <p className="text-xs font-semibold text-[#0284C7]">Recruitment for</p>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {industry.roles.map((role) => (
                          <li key={role} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-slate-400">
                              ·
                            </span>
                            <span>{role}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Recruitment Process */}
      <section className="py-20 bg-[#F6F8FB] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold text-[#0284C7] tracking-wide">
              Our Recruitment Process
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
              Five Structured Steps From Requirement to Deployment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {RECRUITMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col gap-3"
              >
                <span className="text-2xl font-bold text-[#EA580C] tabular-nums">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-[#0B1F3A]">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <p className="text-base font-medium text-[#0B1F3A]">
              Looking for industry-specific hiring support or your next job role?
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
              <a
                href={COMPANY_INFO.jobsPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-11 px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] border border-slate-300 hover:border-[#0B1F3A] rounded-md transition-colors"
              >
                Find a Job
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
