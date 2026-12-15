import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Minus, Plus, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import {
  MAX_MODIFIER,
  MIN_MODIFIER,
  PRESET_ROLLS,
  STANDARD_DICE,
  canUseAdvantageMode,
  clampModifier,
  createEmptyPool,
  executeRoll,
  expressionToTrayState,
  formatRollCopyText,
  parseDiceNotation,
  poolToNotation,
  type DicePool,
  type PresetRoll,
  type RollMode,
  type RollResult,
  type StandardDieSides,
} from '../lib/diceEngine';
import { playDiceClick, playDiceRollClatter } from '../lib/sound';
import { DieShape } from './DieShape';

interface DiceRollerProps {
  notation: string;
  mode: RollMode;
  onNotationChange: (notation: string, mode: RollMode) => void;
  onRollComplete: (result: RollResult) => void;
  lastResult: RollResult | null;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const DiceRoller: React.FC<DiceRollerProps> = ({
  notation,
  mode,
  onNotationChange,
  onRollComplete,
  lastResult,
  soundEnabled,
  onToggleSound,
}) => {
  const [pool, setPool] = useState<DicePool>(() => {
    const parsed = parseDiceNotation(notation);
    return parsed.ok ? expressionToTrayState(parsed.value).pool : createEmptyPool();
  });
  const [modifier, setModifier] = useState<number>(() => {
    const parsed = parseDiceNotation(notation);
    return parsed.ok ? expressionToTrayState(parsed.value).modifier : 0;
  });
  const [inputText, setInputText] = useState<string>(notation);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [isRolling, setIsRolling] = useState<boolean>(false);
  const [animatedFaces, setAnimatedFaces] = useState<number[] | null>(null);
  const [resultCopied, setResultCopied] = useState<boolean>(false);

  const rollTimerRef = useRef<number | null>(null);
  const tickIntervalRef = useRef<number | null>(null);

  // Sync internal tray & input when route or URL ?roll= prop changes externally
  useEffect(() => {
    setInputText(notation);
    const parsed = parseDiceNotation(notation);
    if (parsed.ok) {
      const tray = expressionToTrayState(parsed.value);
      setPool(tray.pool);
      setModifier(tray.modifier);
      setErrorText(null);
    }
  }, [notation]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (rollTimerRef.current !== null) window.clearTimeout(rollTimerRef.current);
      if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);
    };
  }, []);

  const totalDiceInPool = STANDARD_DICE.reduce((acc, s) => acc + pool[s], 0);
  const singleD20Selected = canUseAdvantageMode(pool);

  const triggerRoll = (overrideNotation?: string, overrideMode?: RollMode) => {
    const targetText = overrideNotation !== undefined ? overrideNotation : inputText;
    const targetMode = overrideMode !== undefined ? overrideMode : mode;

    const parsed = parseDiceNotation(targetText);
    if (!parsed.ok) {
      setErrorText(parsed.error);
      return;
    }

    setErrorText(null);

    if (rollTimerRef.current !== null) window.clearTimeout(rollTimerRef.current);
    if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);

    const finalResult = executeRoll(parsed.value, targetMode);
    const reducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    playDiceRollClatter(soundEnabled, reducedMotion);

    if (reducedMotion) {
      setIsRolling(false);
      setAnimatedFaces(null);
      onRollComplete(finalResult);
      return;
    }

    setIsRolling(true);
    const genTempFaces = () =>
      finalResult.dice.map((d) => Math.floor(Math.random() * d.sides) + 1);
    setAnimatedFaces(genTempFaces());

    tickIntervalRef.current = window.setInterval(() => {
      setAnimatedFaces(genTempFaces());
    }, 65);

    rollTimerRef.current = window.setTimeout(() => {
      if (tickIntervalRef.current !== null) window.clearInterval(tickIntervalRef.current);
      setIsRolling(false);
      setAnimatedFaces(null);
      onRollComplete(finalResult);
    }, 240);
  };

  // Global Space / Enter keyboard shortcut to roll when focus is not inside form inputs or interactive buttons
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON' || tag === 'A') {
        return;
      }
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        triggerRoll();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  const applyPoolUpdate = (nextPool: DicePool, nextModifier: number, nextMode: RollMode) => {
    setPool(nextPool);
    setModifier(nextModifier);
    const built = poolToNotation(nextPool, nextModifier);
    if (built) {
      setInputText(built);
      setErrorText(null);
      onNotationChange(built, nextMode);
    } else {
      setInputText('');
      setErrorText(null);
      onNotationChange('', 'normal');
    }
  };

  const adjustDieCount = (sides: StandardDieSides, delta: number) => {
    playDiceClick(soundEnabled, delta > 0 ? 1.08 : 0.9);
    const nextPool = { ...pool };
    const current = nextPool[sides];
    const next = Math.max(0, Math.min(100, current + delta));
    nextPool[sides] = next;

    const nextCanAdv = canUseAdvantageMode(nextPool);
    const nextMode: RollMode = nextCanAdv ? mode : 'normal';
    applyPoolUpdate(nextPool, modifier, nextMode);
  };

  const handleClearPool = () => {
    playDiceClick(soundEnabled, 0.8);
    const empty = createEmptyPool();
    setPool(empty);
    setModifier(0);
    setInputText('');
    setErrorText(null);
    onNotationChange('', 'normal');
  };

  const handleModifierDelta = (delta: number) => {
    playDiceClick(soundEnabled, delta > 0 ? 1.15 : 0.95);
    const nextMod = clampModifier(modifier + delta);
    if (totalDiceInPool === 0) {
      const nextPool = createEmptyPool();
      nextPool[20] = 1;
      applyPoolUpdate(nextPool, nextMod, mode);
    } else {
      applyPoolUpdate(pool, nextMod, mode);
    }
  };

  const handleModeSelect = (nextMode: RollMode) => {
    playDiceClick(soundEnabled, 1.05);
    if (nextMode !== 'normal' && !singleD20Selected) {
      const nextPool = createEmptyPool();
      nextPool[20] = 1;
      applyPoolUpdate(nextPool, modifier, nextMode);
      return;
    }
    const currentNotation = inputText.trim() || poolToNotation(pool, modifier) || '1d20';
    onNotationChange(currentNotation, nextMode);
  };

  const handleInputChange = (val: string) => {
    setInputText(val);
    if (!val.trim()) {
      setErrorText(null);
      setPool(createEmptyPool());
      setModifier(0);
      onNotationChange('', 'normal');
      return;
    }

    const parsed = parseDiceNotation(val);
    if (parsed.ok) {
      setErrorText(null);
      const tray = expressionToTrayState(parsed.value);
      setPool(tray.pool);
      setModifier(tray.modifier);
      onNotationChange(val.trim(), tray.mode);
    } else {
      setErrorText(parsed.error);
    }
  };

  const handlePresetClick = (preset: PresetRoll) => {
    playDiceClick(soundEnabled, 1.1);
    setInputText(preset.notation);
    const parsed = parseDiceNotation(preset.notation);
    if (parsed.ok) {
      const tray = expressionToTrayState(parsed.value);
      setPool(tray.pool);
      setModifier(tray.modifier);
      setErrorText(null);
      onNotationChange(preset.notation, preset.mode);
      triggerRoll(preset.notation, preset.mode);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    triggerRoll();
  };

  const handleCopyResult = async () => {
    if (!lastResult || typeof navigator === 'undefined' || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(formatRollCopyText(lastResult));
      setResultCopied(true);
      window.setTimeout(() => setResultCopied(false), 1800);
    } catch {
      // Clipboard write unavailable
    }
  };

  const modifierLabel = modifier >= 0 ? `+${modifier}` : `${modifier}`;

  return (
    <section aria-label="Dice Roller" className="rounded-2xl border border-[#E5DFD3] bg-white p-5 sm:p-7 shadow-[0_2px_12px_rgba(28,27,24,0.04)]">
      {/* Top Utility Row: Presets + Sound */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#E5DFD3]">
        <div
          className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap"
          role="group"
          aria-label="Quick presets"
        >
          {PRESET_ROLLS.map((preset) => {
            const isSelected =
              inputText.trim().toLowerCase() === preset.notation.toLowerCase() &&
              mode === preset.mode;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                  isSelected
                    ? 'border-[#1B4D3E] bg-[#ECF3F0] text-[#1B4D3E] font-semibold'
                    : 'border-[#E5DFD3] bg-[#FAF8F4] text-[#44403C] hover:border-[#C9C1B2] hover:bg-[#F2EFE9]'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          className="inline-flex self-start sm:self-auto items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FAF8F4] px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:border-[#C9C1B2] hover:text-[#1C1B18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-3.5 w-3.5 text-[#1B4D3E]" aria-hidden="true" />
              <span>Sound on</span>
            </>
          ) : (
            <>
              <VolumeX className="h-3.5 w-3.5 text-[#78716C]" aria-hidden="true" />
              <span>Sound off</span>
            </>
          )}
        </button>
      </div>

      {/* Interactive Dice Tray */}
      <div className="pt-5">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-sm font-semibold text-[#1C1B18]">Dice Tray</h2>
          <div className="flex items-center gap-4 text-xs text-[#57534E]">
            <span className="font-mono-tabular">
              {totalDiceInPool === 0 ? 'No dice selected' : `${totalDiceInPool} ${totalDiceInPool === 1 ? 'die' : 'dice'} in pool`}
            </span>
            <button
              type="button"
              onClick={handleClearPool}
              disabled={totalDiceInPool === 0 && modifier === 0 && inputText === ''}
              className="inline-flex items-center gap-1 font-medium text-[#57534E] hover:text-[#1C1B18] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded px-1 py-0.5"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear pool</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-7">
          {STANDARD_DICE.map((sides) => {
            const count = pool[sides];
            const isActive = count > 0;
            return (
              <div
                key={sides}
                className={`flex flex-col items-center justify-between rounded-xl border p-2 sm:p-3 transition-colors ${
                  isActive
                    ? 'border-[#1B4D3E] bg-[#ECF3F0]/60'
                    : 'border-[#E5DFD3] bg-[#FAF8F4]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => adjustDieCount(sides, 1)}
                  aria-label={`Add d${sides} to pool`}
                  className="group flex flex-col items-center gap-1 w-full pb-1.5 sm:pb-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] rounded-lg"
                >
                  <DieShape
                    sides={sides}
                    label={`d${sides}`}
                    size="md"
                    variant={isActive ? 'active' : 'tray'}
                    className="transition-transform group-hover:scale-105 group-active:scale-95"
                  />
                  <span className="text-[11px] sm:text-xs font-medium text-[#57534E]">
                    {sides === 100 ? 'Percentile' : `${sides}-sided`}
                  </span>
                </button>

                <div className="flex items-center justify-between w-full border-t border-[#E5DFD3] pt-1.5 sm:pt-2 mt-1">
                  <button
                    type="button"
                    onClick={() => adjustDieCount(sides, -1)}
                    disabled={count === 0}
                    aria-label={`Remove one d${sides}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] hover:text-[#1B4D3E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                  >
                    <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <span
                    className="font-mono-tabular text-sm font-semibold text-[#1C1B18] min-w-[2ch] text-center"
                    aria-label={`d${sides} count`}
                  >
                    {count}
                  </span>
                  <button
                    type="button"
                    onClick={() => adjustDieCount(sides, 1)}
                    aria-label={`Add one d${sides}`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] hover:text-[#1B4D3E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls: Modifier + Advantage Toggle + Notation Input + ROLL */}
      <form onSubmit={handleFormSubmit} className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
          {/* Modifier Stepper */}
          <div className="lg:col-span-3">
            <span className="block text-xs font-semibold text-[#57534E] mb-1.5">
              Modifier ({MIN_MODIFIER} to +{MAX_MODIFIER})
            </span>
            <div className="flex items-center justify-between rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] px-2 py-1.5">
              <button
                type="button"
                onClick={() => handleModifierDelta(-1)}
                disabled={modifier <= MIN_MODIFIER}
                aria-label="Decrease modifier"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                className="font-mono-tabular text-base font-bold text-[#1C1B18] px-3"
                data-testid="modifier-value"
              >
                {modifierLabel}
              </span>
              <button
                type="button"
                onClick={() => handleModifierDelta(1)}
                disabled={modifier >= MAX_MODIFIER}
                aria-label="Increase modifier"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5DFD3] bg-white text-[#1C1B18] hover:border-[#1B4D3E] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Advantage / Normal / Disadvantage */}
          <div className="lg:col-span-4">
            <span className="block text-xs font-semibold text-[#57534E] mb-1.5">
              Single d20 Mode
            </span>
            <div
              role="group"
              aria-label="d20 roll mode"
              className="grid grid-cols-3 gap-1 rounded-xl border border-[#E5DFD3] bg-[#F2EFE9] p-1"
            >
              {(['advantage', 'normal', 'disadvantage'] as RollMode[]).map((option) => {
                const active = mode === option;
                const label =
                  option === 'advantage'
                    ? 'Advantage'
                    : option === 'disadvantage'
                      ? 'Disadvantage'
                      : 'Normal';
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => handleModeSelect(option)}
                    aria-pressed={active}
                    className={`rounded-lg px-2 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                      active
                        ? 'bg-[#1B4D3E] text-[#FAF8F4] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1B18]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dice Notation Input + ROLL button */}
          <div className="lg:col-span-5">
            <label
              htmlFor="dice-notation-input"
              className="block text-xs font-semibold text-[#57534E] mb-1.5"
            >
              Dice Notation (e.g. 2d6+3, 4d6kh3, 1d8+2d6+2)
            </label>
            <div className="flex items-stretch gap-2.5">
              <input
                id="dice-notation-input"
                type="text"
                value={inputText}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="1d20+5"
                spellCheck={false}
                autoComplete="off"
                aria-invalid={errorText ? 'true' : 'false'}
                aria-describedby={errorText ? 'notation-error' : undefined}
                className={`min-w-0 flex-1 rounded-xl border bg-[#FAF8F4] px-3.5 py-2.5 font-mono-tabular text-base font-semibold text-[#1C1B18] placeholder:text-[#A8A29E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E] ${
                  errorText ? 'border-[#991B1B]' : 'border-[#D5CFC2]'
                }`}
              />
              <button
                type="submit"
                disabled={Boolean(errorText) || !inputText.trim()}
                className="inline-flex items-center justify-center rounded-xl bg-[#1B4D3E] px-7 py-2.5 text-base font-bold tracking-wide text-[#FAF8F4] transition-colors hover:bg-[#143B2F] active:scale-[0.99] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1B4D3E] whitespace-nowrap shrink-0"
              >
                {isRolling ? 'Rolling...' : 'ROLL'}
              </button>
            </div>
          </div>
        </div>

        {errorText && (
          <p
            id="notation-error"
            role="alert"
            className="rounded-lg border border-[#991B1B]/30 bg-[#FEF2F2] px-3.5 py-2 text-sm font-medium text-[#991B1B]"
          >
            {errorText}
          </p>
        )}
      </form>

      {/* Results Stage */}
      <div
        aria-live="polite"
        data-testid="roll-result-stage"
        className="mt-6 rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-5 sm:p-6"
      >
        {!lastResult && !isRolling ? (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-[#1C1B18]">
                Ready to roll <span className="font-mono-tabular text-[#1B4D3E]">{inputText || 'dice'}</span>
              </p>
              <p className="mt-0.5 text-sm text-[#57534E]">
                Press ROLL, Space, or Enter to cast your dice with fair cryptographic randomness.
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3 min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-mono-tabular font-semibold text-[#1C1B18]">
                  {isRolling ? inputText : lastResult?.notation}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Subtotal:{' '}
                  <strong className="font-mono-tabular text-[#1C1B18]">
                    {isRolling ? '—' : lastResult?.subtotal}
                  </strong>
                </span>
                {lastResult && lastResult.modifier !== 0 && !isRolling && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>
                      Modifier:{' '}
                      <strong className="font-mono-tabular text-[#1C1B18]">
                        {lastResult.modifier > 0 ? `+${lastResult.modifier}` : lastResult.modifier}
                      </strong>
                    </span>
                  </>
                )}
              </div>

              {/* Individual Die Outcomes */}
              <div className="flex flex-wrap items-center gap-3" data-testid="individual-dice-results">
                {isRolling && animatedFaces
                  ? animatedFaces.map((face, i) => (
                      <div key={`anim-${i}`} className="flex flex-col items-center gap-1">
                        <DieShape
                          sides={lastResult?.dice[i]?.sides ?? 20}
                          label={face}
                          size="lg"
                          variant="result"
                          rolling
                        />
                      </div>
                    ))
                  : lastResult?.dice.map((die) => {
                      const variant = !die.kept
                        ? 'dropped'
                        : die.isNat20
                          ? 'nat20'
                          : die.isNat1
                            ? 'nat1'
                            : 'result';

                      return (
                        <div
                          key={die.id}
                          className="flex flex-col items-center gap-1"
                          data-die-kept={die.kept ? 'true' : 'false'}
                        >
                          <DieShape
                            sides={die.sides}
                            label={die.sign === -1 ? `-${die.value}` : die.value}
                            size="lg"
                            variant={variant}
                          />
                          <span className="text-[11px] font-medium text-[#57534E]">
                            d{die.sides}
                            {!die.kept && ' · dropped'}
                          </span>
                          {die.kept && die.isNat20 && (
                            <span className="text-[11px] font-bold tracking-wide text-[#1B4D3E]">
                              NAT 20
                            </span>
                          )}
                          {die.kept && die.isNat1 && (
                            <span className="text-[11px] font-bold tracking-wide text-[#991B1B]">
                              NAT 1
                            </span>
                          )}
                        </div>
                      );
                    })}
              </div>
            </div>

            {/* Grand Total & Copy */}
            <div className="flex items-center justify-between md:flex-col md:items-end gap-3 border-t border-[#E5DFD3] pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6 shrink-0">
              <div className="md:text-right">
                <span className="block text-xs font-medium text-[#57534E]">Grand Total</span>
                <span
                  data-testid="grand-total"
                  className="font-mono-tabular text-4xl sm:text-5xl font-bold tracking-tight text-[#1C1B18]"
                >
                  {isRolling ? '...' : lastResult?.total}
                </span>
              </div>

              {lastResult && !isRolling && (
                <button
                  type="button"
                  onClick={handleCopyResult}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5CFC2] bg-white px-3 py-1.5 text-xs font-medium text-[#1C1B18] hover:border-[#1B4D3E] hover:text-[#1B4D3E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
                >
                  {resultCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1B4D3E]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                      <span>Copy result</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
