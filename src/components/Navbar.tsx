import React, { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { NAV_LINKS } from '../content/communityData';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenAuth: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenAuth,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, profile, authLoading } = useAuth();

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const accountLabel = authLoading
    ? 'Account'
    : user
    ? profile?.fullName?.split(' ')[0] || 'Profile'
    : 'Sign In';

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E5E3F4]">
      <div className="max-w-7xl mx-auto px-6 h-16 md:h-20 flex items-center justify-between gap-6">
        <BrandLogo
          variant="light"
          onNavigate={(path) => {
            setMobileOpen(false);
            onNavigate(path);
          }}
        />

        <nav
          className="hidden xl:flex items-center gap-5"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1.5 font-label text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6D4AFF] rounded ${
                  isActive
                    ? 'text-[#6D4AFF]'
                    : 'text-[#4E526E] hover:text-[#15172A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#6D4AFF] rounded-full"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAuth();
            }}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-[#F7F6FF] text-[#15172A] border border-[#E5E3F4] font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#6D4AFF] hover:text-[#6D4AFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4AFF]"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span>{accountLabel}</span>
          </button>

          <a
            href="/membership"
            onClick={(e) => handleNavClick(e, '/membership')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#5535E0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6D4AFF]"
          >
            Join Us
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-[#F7F6FF] text-[#15172A] border border-[#E5E3F4] hover:border-[#6D4AFF] transition-colors focus-visible:outline-2 focus-visible:outline-[#6D4AFF]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="xl:hidden bg-white border-t border-[#E5E3F4] px-6 py-5 flex flex-col gap-1.5"
          aria-label="Mobile Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={isActive ? 'page' : undefined}
                className={`font-label text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-[#F7F6FF] text-[#6D4AFF]'
                    : 'text-[#15172A] hover:bg-[#F7F6FF]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAuth();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#F7F6FF] text-[#15172A] border border-[#E5E3F4] font-label text-sm font-semibold mt-2"
          >
            <User className="w-4 h-4" aria-hidden="true" />
            <span>{accountLabel}</span>
          </button>
          <a
            href="/membership"
            onClick={(e) => handleNavClick(e, '/membership')}
            className="inline-flex items-center justify-center px-5 py-3 rounded-lg bg-[#6D4AFF] text-white font-label text-sm font-semibold mt-1 hover:bg-[#5535E0] transition-colors"
          >
            Join Our Community
          </a>
        </nav>
      )}
    </header>
  );
};
