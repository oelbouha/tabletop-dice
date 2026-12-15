import React, { useState } from 'react';
import { Check, Copy, Trash2 } from 'lucide-react';
import { computeSessionStats, formatRollCopyText, type RollResult } from '../lib/diceEngine';

interface HistoryPanelProps {
  history: RollResult[];
  onClearHistory: () => void;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onClearHistory }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const stats = computeSessionStats(history);

  const handleCopy = async (item: RollResult) => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formatRollCopyText(item));
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1500);
    } catch {
      // Clipboard unavailable
    }
  };

  const formatTime = (timestamp: number) => {
    try {
      return new Intl.DateTimeFormat(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(new Date(timestamp));
    } catch {
      return '';
    }
  };

  return (
    <section
      aria-label="Session History and Statistics"
      className="mt-8 rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5DFD3]">
        <div>
          <h2 className="text-lg font-bold text-[#1C1B18]">Roll History</h2>
          <p className="text-xs text-[#57534E] mt-0.5">
            Saved locally in your browser across reloads.
          </p>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          disabled={history.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#991B1B]/40 hover:text-[#991B1B] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear history</span>
        </button>
      </div>

      {/* Session Stats Row */}
      <div className="grid grid-cols-2 gap-4 py-4 border-b border-[#E5DFD3] sm:grid-cols-4">
        <div>
          <span className="block text-xs text-[#57534E]">Total Rolls</span>
          <span className="font-mono-tabular text-xl font-bold text-[#1C1B18]" data-testid="stat-count">
            {stats.count}
          </span>
        </div>
        <div>
          <span className="block text-xs text-[#57534E]">Session Average</span>
          <span className="font-mono-tabular text-xl font-bold text-[#1C1B18]" data-testid="stat-avg">
            {stats.count > 0 ? stats.average : '—'}
          </span>
        </div>
        <div>
          <span className="block text-xs text-[#57534E]">Highest Total</span>
          <span className="font-mono-tabular text-xl font-bold text-[#1B4D3E]" data-testid="stat-high">
            {stats.highest !== null ? stats.highest : '—'}
          </span>
        </div>
        <div>
          <span className="block text-xs text-[#57534E]">Lowest Total</span>
          <span className="font-mono-tabular text-xl font-bold text-[#1C1B18]" data-testid="stat-low">
            {stats.lowest !== null ? stats.lowest : '—'}
          </span>
        </div>
      </div>

      {history.length === 0 ? (
        <p className="py-8 text-center text-sm text-[#78716C]">
          No rolls recorded yet. Roll any dice above to build your session log.
        </p>
      ) : (
        <ul className="divide-y divide-[#E5DFD3]" data-testid="history-list">
          {history.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="font-mono-tabular font-semibold text-[#1C1B18]">
                    {item.notation}
                  </span>
                  <span aria-hidden="true" className="text-[#A8A29E]">·</span>
                  <span className="text-xs text-[#78716C] font-mono-tabular">
                    {formatTime(item.timestamp)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#57534E] font-mono-tabular">
                  <span>Dice:</span>
                  {item.dice.map((d, idx) => (
                    <span
                      key={d.id}
                      className={`${
                        !d.kept
                          ? 'line-through text-[#A8A29E]'
                          : d.isNat20
                            ? 'font-bold text-[#1B4D3E]'
                            : d.isNat1
                              ? 'font-bold text-[#991B1B]'
                              : 'text-[#1C1B18]'
                      }`}
                    >
                      {d.sign === -1 ? `-${d.value}` : d.value}
                      {idx < item.dice.length - 1 ? ',' : ''}
                    </span>
                  ))}
                  {item.modifier !== 0 && (
                    <span className="text-[#57534E]">
                      ({item.modifier > 0 ? `+${item.modifier}` : item.modifier})
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                <span className="font-mono-tabular text-xl font-bold text-[#1C1B18]">
                  = {item.total}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  aria-label={`Copy ${item.notation} result ${item.total}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-2.5 py-1.5 text-xs font-medium text-[#57534E] hover:border-[#1B4D3E] hover:text-[#1B4D3E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1B4D3E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
