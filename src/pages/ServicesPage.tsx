import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/siteContent';
import { SafeImage } from '../components/SafeImage';

export function ServicesPage() {
  const scrollToService = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-[#0B1F3A] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-5">
          <p className="text-xs font-semibold text-sky-300 tracking-wide">Our Services</p>
          <h1 className="text-[clamp(2rem,3.4vw,3rem)] font-bold leading-tight max-w-3xl">
            Complete Workforce Solutions Under One Roof
          </h1>
          <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
            At Multifix Carrier Recruitment, we provide flexible recruitment and staffing services
            designed to meet the workforce requirements of businesses across different industries.
          </p>

          <div className="pt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => scrollToService(service.id)}
                className="text-sky-200 hover:text-white underline-offset-4 hover:underline transition-colors whitespace-nowrap cursor-pointer"
              >
                {service.number}. {service.title}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <div className="divide-y divide-slate-200">
        {SERVICES.map((service, index) => {
          const isEven = index % 2 === 0;
          const hasImage = Boolean(service.image);

          return (
            <section
              key={service.id}
              id={service.id}
              className={`scroll-mt-20 py-16 sm:py-20 ${isEven ? 'bg-white' : 'bg-[#F6F8FB]'}`}
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-8">
                {hasImage ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div
                      className={`lg:col-span-6 space-y-6 ${
                        index === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <div className="space-y-3">
                        <span className="text-xs font-semibold text-[#EA580C] tabular-nums">
                          {service.number}.
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                          {service.title}
                        </h2>
                        <p className="text-base text-slate-600 leading-relaxed">
                          {service.fullDescription}
                        </p>
                      </div>

                      {service.listItems && (
                        <div className="space-y-4 pt-2">
                          <h3 className="text-sm font-semibold text-[#0B1F3A]">
                            {service.listTitle}
                          </h3>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm text-slate-700">
                            {service.listItems.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 pb-2 border-b border-slate-200/70"
                              >
                                <span
                                  aria-hidden="true"
                                  className="text-[#0284C7] font-semibold mt-[1px]"
                                >
                                  —
                                </span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="pt-2">
                        <a
                          href={COMPANY_INFO.jobsPortalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-11 px-6 py-2.5 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors"
                        >
                          Enquire for {service.title}
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    <div
                      className={`lg:col-span-6 ${index === 1 ? 'lg:order-1' : ''}`}
                    >
                      <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                        <SafeImage
                          src={service.image!}
                          alt={service.imageAlt || service.title}
                          className="w-full aspect-[4/3] object-cover"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    <div className="lg:col-span-5 space-y-3">
                      <span className="text-xs font-semibold text-[#EA580C] tabular-nums">
                        {service.number}.
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1F3A]">
                        {service.title}
                      </h2>
                    </div>
                    <div className="lg:col-span-7 space-y-5">
                      <p className="text-base text-slate-600 leading-relaxed">
                        {service.fullDescription}
                      </p>
                      {service.note && (
                        <p className="text-sm text-slate-500 leading-relaxed border-t border-slate-200 pt-4">
                          {service.note}
                        </p>
                      )}
                      <div>
                        <a
                          href={COMPANY_INFO.jobsPortalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#EA580C] transition-colors"
                        >
                          Request {service.title} support
                          <ArrowRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <section className="py-16 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-bold">Need a Custom Staffing Plan?</h2>
            <p className="text-sm sm:text-base text-slate-300">
              Whether you are hiring 10 employees or 1,000 employees, share your requirement with
              our recruitment team.
            </p>
          </div>
          <a
            href={COMPANY_INFO.jobsPortalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-11 px-6 py-3 text-sm font-semibold text-white bg-[#EA580C] hover:bg-[#C2410C] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Hire Talent
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
