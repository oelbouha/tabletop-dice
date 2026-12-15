import React, { useState } from 'react';
import { Check, Link2, Menu, X } from 'lucide-react';
import { HEADER_NAV_ROUTES, type RoutePath } from '../data/routes';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: RoutePath) => void;
  onCopyLink: () => void;
  linkCopied: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onCopyLink,
  linkCopied,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="border-b border-[#E5DFD3] bg-[#FAF8F4]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#1C1B18] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded"
        >
          <svg
            viewBox="0 0 32 32"
            className="h-6 w-6 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <polygon
              points="16,2 28,9 28,23 16,30 4,23 4,9"
              fill="#1B4D3E"
              stroke="#143B2F"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <polygon
              points="16,8 23,20.5 9,20.5"
              stroke="#FAF8F4"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <line x1="16" y1="2" x2="16" y2="8" stroke="#FAF8F4" strokeWidth="1.1" />
          </svg>
          <span>Tabletop Dice</span>
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#57534E]"
        >
          {HEADER_NAV_ROUTES.map((route) => {
            const isActive = currentPath === route.path;
            return (
              <a
                key={route.path}
                href={route.path}
                onClick={(e) => handleLinkClick(e, route.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#1C1B18] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded ${
                  isActive ? 'text-[#1B4D3E] font-semibold underline decoration-2 underline-offset-4' : ''
                }`}
              >
                {route.navLabel}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onCopyLink}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5CFC2] bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1B18] transition-colors hover:border-[#1B4D3E] hover:text-[#1B4D3E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {linkCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1B4D3E]" aria-hidden="true" />
                <span>Link copied</span>
              </>
            ) : (
              <>
                <Link2 className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                <span>Copy link</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#D5CFC2] bg-white p-2 text-[#1C1B18] hover:border-[#1B4D3E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[#E5DFD3] bg-[#F2EFE9] px-4 py-3"
        >
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className={`text-sm font-medium py-1 whitespace-nowrap ${
                currentPath === '/' ? 'text-[#1B4D3E] font-semibold underline underline-offset-4' : 'text-[#57534E]'
              }`}
            >
              Dice Roller
            </a>
            {HEADER_NAV_ROUTES.map((route) => {
              const isActive = currentPath === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.path)}
                  className={`text-sm font-medium py-1 whitespace-nowrap ${
                    isActive ? 'text-[#1B4D3E] font-semibold underline underline-offset-4' : 'text-[#57534E]'
                  }`}
                >
                  {route.navLabel}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
