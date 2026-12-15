import React from 'react';
import { ArrowLeft } from 'lucide-react';
import type { RoutePath } from '../data/routes';
import { DieShape } from './DieShape';

interface NotFoundPageProps {
  onNavigate: (path: RoutePath) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <section className="mx-auto max-w-xl py-16 text-center space-y-5">
      <div className="flex justify-center">
        <DieShape sides={20} label="1" size="lg" variant="nat1" />
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#1C1B18] [text-wrap:balance]">
        Critical Miss — Page Not Found
      </h1>
      <p className="text-base text-[#57534E] leading-relaxed">
        The dice roller page you requested does not exist. Head back to the main tray to roll d4 through d100 or custom dice notation.
      </p>
      <div className="pt-2">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] hover:bg-[#143B2F] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Tabletop Dice</span>
        </a>
      </div>
    </section>
  );
};
