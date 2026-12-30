import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HOSPITAL_INFO, Language, UI_COPY } from '../data/content';
import { EyeLogoMark } from './EyeLogoMark';

interface HeaderProps {
  lang: Language;
  onBookClick: () => void;
}

export function Header({ lang, onBookClick }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: '#services', label: UI_COPY.nav.services[lang] },
    { href: '#facilities', label: UI_COPY.nav.facilities[lang] },
    { href: '#about', label: UI_COPY.nav.about[lang] },
    { href: '#contact', label: UI_COPY.nav.contact[lang] },
  ];

  const handleMobileNav = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 text-[#0F172A] font-semibold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0"
        >
          <EyeLogoMark className="w-7 h-5 shrink-0" />
          <span>{lang === 'en' ? HOSPITAL_INFO.name : HOSPITAL_INFO.nameHindi}</span>
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#0B4F9E] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#0B4F9E]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B4F9E] rounded-lg hover:bg-[#093E7E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {UI_COPY.nav.bookCta[lang]}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#0F172A] hover:bg-[#F1F5F9] transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-5 py-4">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleMobileNav}
                className="py-3 px-2 text-base font-medium text-[#0F172A] border-b border-[#F1F5F9] hover:text-[#0B4F9E] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookClick();
              }}
              className="mt-3 w-full py-3 px-5 text-sm font-semibold text-white bg-[#0B4F9E] rounded-lg hover:bg-[#093E7E] transition-colors cursor-pointer"
            >
              {UI_COPY.hero.primaryCta[lang]}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
