import React from 'react';
import { ROUTES, type RoutePath } from '../data/routes';

interface FooterProps {
  currentPath: string;
  onNavigate: (path: RoutePath) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentPath, onNavigate }) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#E5DFD3] bg-[#F2EFE9] mt-16">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-base font-bold text-[#1C1B18]">Tabletop Dice</p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
              Free, ad-free polyhedral dice roller powered by cryptographic browser randomness. All history stays locally on your device.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2.5 sm:grid-cols-3">
            {ROUTES.map((route) => {
              const isActive = currentPath === route.path;
              return (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleLinkClick(e, route.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm whitespace-nowrap transition-colors hover:text-[#1C1B18] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded ${
                    isActive ? 'font-semibold text-[#1B4D3E]' : 'text-[#57534E]'
                  }`}
                >
                  {route.navLabel}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 border-t border-[#E5DFD3] pt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#78716C]">
          <span>Standard polyhedral dice · d4, d6, d8, d10, d12, d20, d100</span>
          <span>Shortcuts: Space or Enter to roll</span>
        </div>
      </div>
    </footer>
  );
};
