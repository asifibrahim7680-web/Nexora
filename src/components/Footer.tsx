import React from 'react';
import { Github, Instagram, Linkedin } from 'lucide-react';
import { COMMUNITY_INFO } from '../content/communityData';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenLegal,
  onOpenAdmin,
}) => {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#15172A] text-white py-14">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 flex flex-col gap-4">
            <BrandLogo variant="dark" onNavigate={onNavigate} />
            <p className="font-body text-sm leading-6 text-[#B7BBD4] max-w-sm text-pretty">
              An inclusive student-led community founded by {COMMUNITY_INFO.founder} to
              connect students across colleges through learning, leadership, and shared
              opportunities.
            </p>
            <p className="font-label text-xs font-semibold text-[#FF795C]">
              {COMMUNITY_INFO.footerTagline}
            </p>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-3">
            <h3 className="font-headline text-sm font-bold text-white">Quick Links</h3>
            <ul className="flex flex-col gap-2 text-sm text-[#B7BBD4]">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white transition-colors">
                  About Our Community
                </a>
              </li>
              <li>
                <a href="/activities" onClick={(e) => handleLink(e, '/activities')} className="hover:text-white transition-colors">
                  Our Activities
                </a>
              </li>
              <li>
                <a href="/team" onClick={(e) => handleLink(e, '/team')} className="hover:text-white transition-colors">
                  Community Team
                </a>
              </li>
              <li>
                <a href="/gallery" onClick={(e) => handleLink(e, '/gallery')} className="hover:text-white transition-colors">
                  Gallery
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-3">
            <h3 className="font-headline text-sm font-bold text-white">
              Events &amp; Programs
            </h3>
            <ul className="flex flex-col gap-2 text-sm text-[#B7BBD4]">
              <li>
                <a href="/events" onClick={(e) => handleLink(e, '/events')} className="hover:text-white transition-colors">
                  Events &amp; Workshops
                </a>
              </li>
              <li>
                <a href="/programs" onClick={(e) => handleLink(e, '/programs')} className="hover:text-white transition-colors">
                  Programs &amp; Opportunities
                </a>
              </li>
              <li>
                <a href="/chapters" onClick={(e) => handleLink(e, '/chapters')} className="hover:text-white transition-colors">
                  College Chapters
                </a>
              </li>
              <li>
                <a href="/membership" onClick={(e) => handleLink(e, '/membership')} className="hover:text-white transition-colors">
                  Join Us (Student Membership)
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="font-headline text-sm font-bold text-white">
              Contact Information
            </h3>
            <div className="flex flex-col gap-1.5 font-body text-sm text-[#B7BBD4]">
              <a
                href={`mailto:${COMMUNITY_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                {COMMUNITY_INFO.email}
              </a>
              <span>{COMMUNITY_INFO.location}</span>
              <a
                href="/contact"
                onClick={(e) => handleLink(e, '/contact')}
                className="text-[#FF795C] hover:underline font-medium pt-0.5"
              >
                Send an Enquiry
              </a>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={COMMUNITY_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexora on Instagram"
                className="w-9 h-9 rounded-lg bg-[#1E213A] border border-[#2D3152] flex items-center justify-center text-[#B7BBD4] hover:text-white hover:border-[#FF795C] transition-colors"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={COMMUNITY_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexora on LinkedIn"
                className="w-9 h-9 rounded-lg bg-[#1E213A] border border-[#2D3152] flex items-center justify-center text-[#B7BBD4] hover:text-white hover:border-[#2563EB] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={COMMUNITY_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nexora on GitHub"
                className="w-9 h-9 rounded-lg bg-[#1E213A] border border-[#2D3152] flex items-center justify-center text-[#B7BBD4] hover:text-white hover:border-[#6D4AFF] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-[#262943] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#8E93B5]">
            © 2026 {COMMUNITY_INFO.name} · Student Community Founded by {COMMUNITY_INFO.founder} · {COMMUNITY_INFO.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-5 text-xs font-label text-[#B7BBD4]">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors"
            >
              Community Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors"
            >
              Code of Conduct &amp; Terms
            </button>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hover:text-[#FF795C] transition-colors"
            >
              Organizer Portal
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
