import React from 'react';
import { ROUTES, type RouteConfig, type RoutePath } from '../data/routes';

interface SeoContentProps {
  route: RouteConfig;
  onNavigate: (path: RoutePath) => void;
}

export const SeoContent: React.FC<SeoContentProps> = ({ route, onNavigate }) => {
  return (
    <div className="mt-14 space-y-14">
      {/* Section 1: How to Use */}
      <section aria-labelledby="how-to-use-heading" className="border-t border-[#E5DFD3] pt-10">
        <h2 id="how-to-use-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          How to Use the {route.navLabel}
        </h2>
        <ol className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {route.howToSteps.map((step, idx) => (
            <li key={idx} className="space-y-2">
              <span className="font-mono-tabular text-xs font-semibold text-[#1B4D3E]">
                0{idx + 1}.
              </span>
              <p className="text-sm leading-relaxed text-[#44403C]">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 2: Probability & Average Table */}
      <section aria-labelledby="probability-heading" className="border-t border-[#E5DFD3] pt-10">
        <h2 id="probability-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          {route.probabilityTable.heading}
        </h2>
        <p className="mt-2 text-sm text-[#57534E] max-w-2xl">
          {route.probabilityTable.caption}
        </p>

        <div className="mt-5 overflow-x-auto rounded-xl border border-[#E5DFD3] bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#F2EFE9] text-[#1C1B18]">
                {route.probabilityTable.columns.map((col, idx) => (
                  <th key={idx} className="px-4 py-3 font-semibold whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5DFD3]">
              {route.probabilityTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-[#FAF8F4]">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 ${
                        cIdx === 0
                          ? 'font-semibold text-[#1C1B18]'
                          : 'font-mono-tabular text-[#44403C]'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: When to Use */}
      <section aria-labelledby="when-to-use-heading" className="border-t border-[#E5DFD3] pt-10">
        <h2 id="when-to-use-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          {route.whenToUseHeading}
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
          {route.whenToUse.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[#E5DFD3] bg-white p-5 space-y-2"
            >
              <h3 className="text-base font-bold text-[#1C1B18]">{item.title}</h3>
              <p className="text-sm leading-relaxed text-[#57534E]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 4: FAQ (matches FAQPage JSON-LD) */}
      <section aria-labelledby="faq-heading" className="border-t border-[#E5DFD3] pt-10">
        <h2 id="faq-heading" className="font-display text-2xl font-bold text-[#1C1B18]">
          Frequently Asked Questions
        </h2>
        <dl className="mt-5 divide-y divide-[#E5DFD3] rounded-xl border border-[#E5DFD3] bg-white">
          {route.faq.map((entry, idx) => (
            <div key={idx} className="p-5 sm:p-6">
              <dt className="text-base font-bold text-[#1C1B18]">{entry.question}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-[#57534E]">{entry.answer}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Related Dice Rollers Internal Links */}
      <section aria-labelledby="related-rollers-heading" className="border-t border-[#E5DFD3] pt-10">
        <h2 id="related-rollers-heading" className="text-base font-bold text-[#1C1B18]">
          Explore Specialized Dice Rollers
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {ROUTES.filter((r) => r.path !== route.path).map((other) => (
            <a
              key={other.path}
              href={other.path}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(other.path);
              }}
              className="text-sm font-medium text-[#1B4D3E] hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded"
            >
              {other.h1}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
};
