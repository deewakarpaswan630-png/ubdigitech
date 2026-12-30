import { ArrowUpRight } from 'lucide-react';
import { HOSPITAL_INFO, Language, UI_COPY } from '../data/content';
import { EyeLogoMark } from './EyeLogoMark';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#E2E8F0]">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-2.5 text-[#0F172A] font-semibold text-lg tracking-tight"
            >
              <EyeLogoMark className="w-7 h-5 shrink-0" />
              <span>{lang === 'en' ? HOSPITAL_INFO.name : HOSPITAL_INFO.nameHindi}</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] max-w-sm">
              {lang === 'en' ? HOSPITAL_INFO.addressEn : HOSPITAL_INFO.addressHi}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium text-[#0B4F9E] tabular-nums">
              <a href={`tel:+91${HOSPITAL_INFO.primaryPhone}`} className="hover:underline">
                {HOSPITAL_INFO.primaryPhone}
              </a>
              <span className="text-[#CBD5E1]" aria-hidden="true">
                ·
              </span>
              <a href={`tel:+91${HOSPITAL_INFO.secondaryPhone}`} className="hover:underline">
                {HOSPITAL_INFO.secondaryPhone}
              </a>
            </div>
          </div>

          {/* Navigation Mirror */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-[#0F172A] mb-4">
              {lang === 'en' ? 'Quick Links' : 'त्वरित लिंक'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <a href="#services" className="hover:text-[#0B4F9E] transition-colors">
                  {UI_COPY.nav.services[lang]}
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-[#0B4F9E] transition-colors">
                  {UI_COPY.nav.facilities[lang]}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#0B4F9E] transition-colors">
                  {UI_COPY.nav.about[lang]}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#0B4F9E] transition-colors">
                  {UI_COPY.nav.contact[lang]}
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-[#0F172A] mb-4">
              {lang === 'en' ? 'Connect' : 'संपर्क सूत्र'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#475569]">
              <li>
                <a
                  href={HOSPITAL_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0B4F9E] transition-colors"
                >
                  <span>Instagram ({HOSPITAL_INFO.handle})</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={HOSPITAL_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0B4F9E] transition-colors"
                >
                  <span>{UI_COPY.contact.directionsBtn[lang]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & UB Digitech Credit */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © {year} {UI_COPY.footer.rights[lang]}
          </p>
          <p>
            {UI_COPY.footer.creditPrefix[lang]}{' '}
            <a
              href={HOSPITAL_INFO.developerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0F172A] hover:text-[#0B4F9E] underline underline-offset-4 transition-colors"
            >
              {HOSPITAL_INFO.developerName}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
