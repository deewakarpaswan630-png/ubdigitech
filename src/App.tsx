import { useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronDown, Phone } from 'lucide-react';
import {
  CLINIC_GALLERY,
  FACILITIES,
  FAQS,
  HOSPITAL_INFO,
  IMAGES,
  Language,
  SERVICES,
  UI_COPY,
} from './data/content';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ResilientImage } from './components/ResilientImage';
import { AppointmentSection } from './components/AppointmentSection';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const scrollToContact = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceId(serviceId);
    }
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header lang={lang} onBookClick={() => scrollToContact()} />

      <main className="flex-1">
        {/* Hero Section: Split items-stretch layout + Language Toggle */}
        <section className="bg-white border-b border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12 sm:py-16 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Copy Column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-8">
                <div>
                  {/* Quiet location kicker + Interactive Language Switcher */}
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                    <p className="text-xs sm:text-sm font-medium text-[#475569]">
                      {UI_COPY.hero.kicker[lang]}
                    </p>

                    <div
                      role="group"
                      aria-label="Language selection"
                      className="inline-flex items-center p-1 bg-[#F1F5F9] rounded-lg"
                    >
                      <button
                        type="button"
                        onClick={() => setLang('en')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          lang === 'en'
                            ? 'bg-white text-[#0F172A] shadow-sm'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        English
                      </button>
                      <button
                        type="button"
                        onClick={() => setLang('hi')}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          lang === 'hi'
                            ? 'bg-white text-[#0F172A] shadow-sm'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        हिन्दी
                      </button>
                    </div>
                  </div>

                  <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.12] tracking-tight text-[#0F172A]">
                    {UI_COPY.hero.headline[lang]}
                  </h1>

                  <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569] max-w-xl">
                    {UI_COPY.hero.subtext[lang]}
                  </p>

                  {/* Primary Action & Direct Call */}
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => scrollToContact()}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#0B4F9E] hover:bg-[#093E7E] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>{UI_COPY.hero.primaryCta[lang]}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={`tel:+91${HOSPITAL_INFO.primaryPhone}`}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-[#0F172A] bg-[#F1F5F9] hover:bg-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap tabular-nums"
                    >
                      <Phone className="w-4 h-4 text-[#0B4F9E]" aria-hidden="true" />
                      <span>{UI_COPY.hero.secondaryCta[lang]}</span>
                    </a>
                  </div>
                </div>

                {/* Quiet Bilingual Mission Anchor */}
                <p className="pt-6 border-t border-[#E2E8F0] text-sm text-[#475569] leading-relaxed">
                  {lang === 'en' ? UI_COPY.about.quoteHi : UI_COPY.about.quoteEn}
                </p>
              </div>

              {/* Right Focal Hero Photograph */}
              <div className="lg:col-span-6 relative rounded-2xl overflow-hidden bg-[#EFF6FF] min-h-[280px] sm:min-h-[380px] lg:min-h-0">
                <ResilientImage
                  src={IMAGES.hero}
                  alt={
                    lang === 'en'
                      ? 'Ophthalmologist examining a patient with a slit-lamp at Sri Siddhi Netralaya'
                      : 'श्री सिद्धि नेत्रालय में स्लिट-लैंप से नेत्र परीक्षण करते चिकित्सक'
                  }
                  fallbackTitle={HOSPITAL_INFO.name}
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-6 py-5">
                  <p className="text-sm font-medium text-white">
                    {UI_COPY.hero.imageCaption[lang]}
                  </p>
                  <p className="text-xs text-white/85 mt-0.5">
                    {lang === 'en' ? HOSPITAL_INFO.shortLocationEn : HOSPITAL_INFO.shortLocationHi}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width 4-column practical hospital strip below the hero split */}
          <div className="border-t border-[#E2E8F0] bg-[#F8FAFC]">
            <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
              <div className="py-6 sm:pr-6">
                <p className="text-xs font-medium text-[#64748B]">
                  {UI_COPY.strip.locationLabel[lang]}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {UI_COPY.strip.locationValue[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {UI_COPY.strip.locationSub[lang]}
                </p>
              </div>

              <div className="py-6 sm:px-6">
                <p className="text-xs font-medium text-[#64748B]">
                  {UI_COPY.strip.phoneLabel[lang]}
                </p>
                <div className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[#0B4F9E] tabular-nums">
                  <a href={`tel:+91${HOSPITAL_INFO.primaryPhone}`} className="hover:underline">
                    {HOSPITAL_INFO.primaryPhone}
                  </a>
                  <span className="text-[#CBD5E1]" aria-hidden="true">
                    |
                  </span>
                  <a href={`tel:+91${HOSPITAL_INFO.secondaryPhone}`} className="hover:underline">
                    {HOSPITAL_INFO.secondaryPhone}
                  </a>
                </div>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {UI_COPY.strip.phoneSub[lang]}
                </p>
              </div>

              <div className="py-6 sm:pr-6 lg:px-6 border-t sm:border-t lg:border-t-0 border-[#E2E8F0]">
                <p className="text-xs font-medium text-[#64748B]">
                  {UI_COPY.strip.socialLabel[lang]}
                </p>
                <a
                  href={HOSPITAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-sm font-semibold text-[#0F172A] hover:text-[#0B4F9E] transition-colors"
                >
                  <span>{HOSPITAL_INFO.handle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {UI_COPY.strip.socialSub[lang]}
                </p>
              </div>

              <div className="py-6 sm:pl-6 border-t sm:border-t lg:border-t-0 border-[#E2E8F0]">
                <p className="text-xs font-medium text-[#64748B]">
                  {UI_COPY.strip.missionLabel[lang]}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#0F172A]">
                  {UI_COPY.strip.missionValue[lang]}
                </p>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  {UI_COPY.strip.missionSub[lang]}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Services Section: Clean editorial numbered index */}
        <section id="services" className="scroll-mt-20 py-20 sm:py-24 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-14">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A]">
                {UI_COPY.services.heading[lang]}
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                {UI_COPY.services.subheading[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[#E2E8F0]">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="py-8 md:pr-8 border-b border-[#E2E8F0] flex flex-col justify-between gap-6 group"
                >
                  <div>
                    <p className="text-xs font-medium text-[#64748B] tabular-nums">
                      <span>{service.index}.</span>{' '}
                      <span aria-hidden="true">·</span>{' '}
                      <span>{service.category[lang]}</span>
                    </p>
                    <h3 className="mt-3 text-xl font-semibold text-[#0F172A] tracking-tight">
                      {service.title[lang]}
                    </h3>
                    <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                      {service.description[lang]}
                    </p>
                  </div>

                  <div>
                    <button
                      type="button"
                      onClick={() => scrollToContact(service.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B4F9E] hover:text-[#093E7E] transition-colors cursor-pointer"
                    >
                      <span>{UI_COPY.services.action[lang]}</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Facilities & Clinical Environment: Asymmetric Showcase */}
        <section id="facilities" className="scroll-mt-20 py-20 sm:py-24 bg-white border-y border-[#E2E8F0]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="max-w-2xl mb-14">
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A]">
                {UI_COPY.facilities.heading[lang]}
              </h2>
              <p className="mt-4 text-base text-[#475569] leading-relaxed">
                {UI_COPY.facilities.subheading[lang]}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Primary Highlight Card (7 cols) */}
              <article className="lg:col-span-7 flex flex-col">
                <div className="aspect-[4/3] lg:aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#F1F5F9]">
                  <ResilientImage
                    src={FACILITIES[0].image}
                    alt={FACILITIES[0].imageAlt[lang]}
                    fallbackTitle={FACILITIES[0].title[lang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="pt-5">
                  <p className="text-xs font-medium text-[#0B4F9E]">
                    {FACILITIES[0].label[lang]}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-semibold text-[#0F172A] tracking-tight">
                    {FACILITIES[0].title[lang]}
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-base text-[#475569] leading-relaxed max-w-2xl">
                    {FACILITIES[0].description[lang]}
                  </p>
                </div>
              </article>

              {/* Two Stacked Secondary Facility Cards (5 cols) */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-8">
                {FACILITIES.slice(1).map((facility) => (
                  <article key={facility.id} className="grid grid-cols-1 sm:grid-cols-12 lg:grid-cols-12 gap-5 items-start">
                    <div className="sm:col-span-5 lg:col-span-5 aspect-[4/3] overflow-hidden rounded-xl bg-[#F1F5F9]">
                      <ResilientImage
                        src={facility.image}
                        alt={facility.imageAlt[lang]}
                        fallbackTitle={facility.title[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 lg:col-span-7">
                      <p className="text-xs font-medium text-[#0B4F9E]">
                        {facility.label[lang]}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold text-[#0F172A] tracking-tight">
                        {facility.title[lang]}
                      </h3>
                      <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                        {facility.description[lang]}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About & Mission Section */}
        <section id="about" className="scroll-mt-20 py-20 sm:py-24 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#0B4F9E] mb-3">
                  {UI_COPY.about.heading[lang]}
                </p>
                <blockquote className="text-2xl sm:text-3xl font-semibold leading-snug tracking-tight text-[#0F172A]">
                  “{lang === 'en' ? UI_COPY.about.quoteEn : UI_COPY.about.quoteHi}”
                </blockquote>
                <p className="mt-5 text-sm leading-relaxed text-[#64748B]">
                  {lang === 'en' ? UI_COPY.about.quoteHi : UI_COPY.about.quoteEn}
                </p>
              </div>

              <div className="lg:col-span-7 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
                {UI_COPY.about.points.map((point, idx) => (
                  <div key={point.title.en} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                    <div className="sm:col-span-5">
                      <p className="text-xs font-medium text-[#64748B] tabular-nums mb-1">
                        0{idx + 1}.
                      </p>
                      <h3 className="text-lg font-semibold text-[#0F172A]">
                        {point.title[lang]}
                      </h3>
                    </div>
                    <p className="sm:col-span-7 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                      {point.body[lang]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Restored Clinic Consultation Gallery */}
            <div className="mt-16 pt-14 border-t border-[#E2E8F0]">
              <div className="max-w-2xl mb-10">
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
                  {UI_COPY.gallery.heading[lang]}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                  {UI_COPY.gallery.subheading[lang]}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {CLINIC_GALLERY.map((item) => (
                  <figure key={item.id} className="flex flex-col">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E2E8F0]">
                      <ResilientImage
                        src={item.image}
                        alt={item.alt[lang]}
                        fallbackTitle={item.title[lang]}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="pt-4">
                      <p className="text-base font-semibold text-[#0F172A]">
                        {item.title[lang]}
                      </p>
                      <p className="mt-1 text-sm text-[#475569] leading-relaxed">
                        {item.caption[lang]}
                      </p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Patient FAQ Section */}
        <section className="py-16 sm:py-20 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-4xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#0F172A]">
                {UI_COPY.faq.heading[lang]}
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
                {UI_COPY.faq.subheading[lang]}
              </p>
            </div>

            <div className="divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group"
                    >
                      <span className="text-base font-medium text-[#0F172A] group-hover:text-[#0B4F9E] transition-colors">
                        {faq.question[lang]}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#64748B] transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0B4F9E]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-8 text-sm sm:text-[15px] leading-relaxed text-[#475569]">
                        {faq.answer[lang]}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive Appointment & Contact Section */}
        <AppointmentSection
          lang={lang}
          selectedServiceId={selectedServiceId}
          onServiceChange={setSelectedServiceId}
        />
      </main>

      <Footer lang={lang} />
    </div>
  );
}
