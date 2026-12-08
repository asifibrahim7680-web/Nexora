import React from 'react';
import { ChevronRight } from 'lucide-react';

interface PageBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  onNavigate: (path: string) => void;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  eyebrow,
  title,
  description,
  breadcrumb,
  onNavigate,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#F7F6FF] border-b border-[#E5E3F4] py-14 lg:py-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-[#6D4AFF]/10 blur-3xl"
      />
      <div className="relative max-w-7xl mx-auto px-6 flex flex-col gap-4">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs font-label text-[#717591]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-[#6D4AFF] transition-colors"
          >
            Home
          </a>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#15172A]">{breadcrumb}</span>
        </nav>

        <span className="font-label text-xs font-bold tracking-[0.12em] uppercase text-[#6D4AFF]">
          {eyebrow}
        </span>

        <h1 className="font-display text-[30px] sm:text-[40px] lg:text-[46px] leading-[1.15] tracking-[-0.8px] font-bold text-[#15172A] max-w-3xl text-balance">
          {title}
        </h1>

        <p className="font-body text-base sm:text-lg leading-7 text-[#4E526E] max-w-2xl text-pretty">
          {description}
        </p>
      </div>
    </section>
  );
};
