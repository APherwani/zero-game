'use client';

import type { ScoringMode } from '@/lib/types';
import { BAAZIGAR_MULTIPLIER, scoreBid } from '@/lib/game-logic';

interface ScoringModePickerProps {
  scoringMode: ScoringMode;
  canEdit: boolean;
  onChange: (mode: ScoringMode) => void;
}

const OPTIONS: { value: ScoringMode; label: string; formula: string }[] = [
  { value: 'classic', label: 'Classic', formula: '10 + bid' },
  { value: 'baazigar', label: 'Baazigar', formula: `10 + ${BAAZIGAR_MULTIPLIER} × bid` },
];

export default function ScoringModePicker({ scoringMode, canEdit, onChange }: ScoringModePickerProps) {
  return (
    <div className="mb-6">
      <h3 className="text-white/60 text-sm mb-3 font-medium">Scoring</h3>
      <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label="Scoring mode">
        {OPTIONS.map((opt) => {
          const active = scoringMode === opt.value;
          const activeClass = opt.value === 'baazigar'
            ? 'bg-orange-500/15 border-orange-400/60 text-orange-200'
            : 'bg-yellow-500/15 border-yellow-400/60 text-yellow-200';
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${opt.label} scoring: ${opt.formula}`}
              disabled={!canEdit}
              onClick={() => canEdit && !active && onChange(opt.value)}
              className={`rounded-lg border px-3 py-2 text-left transition-colors ${
                active ? activeClass : 'bg-white/5 border-white/10 text-white/50'
              } ${canEdit && !active ? 'hover:border-white/30 hover:text-white/80 cursor-pointer' : ''} ${
                !canEdit ? 'cursor-default' : ''
              }`}
            >
              <div className="font-semibold text-sm">{opt.label}</div>
              <div className="text-[11px] sm:text-xs opacity-80 font-mono whitespace-nowrap">{opt.formula}</div>
            </button>
          );
        })}
      </div>
      <p className="text-white/40 text-xs mt-2 text-center">
        {scoringMode === 'baazigar'
          ? `Make bid 0 → ${scoreBid(0, 0, 'baazigar')}, bid 2 → ${scoreBid(2, 2, 'baazigar')}, bid 4 → ${scoreBid(4, 4, 'baazigar')}. Miss → 0. Fortune favours the bold.`
          : `Make bid 0 → ${scoreBid(0, 0)}, bid 2 → ${scoreBid(2, 2)}. Miss → 0.`}
        {!canEdit && ' The host picks the scoring.'}
      </p>
    </div>
  );
}
