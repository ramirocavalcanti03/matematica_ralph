import React from 'react';
import {
  GRADE_META,
  getRacerById,
  RaceOutcome,
} from '../game/types';
import { RacerKartSprite, TrophyEmblem } from './GameSprites';
import { RotateCcw, SlidersHorizontal, Star } from 'lucide-react';

interface VictoryModalProps {
  outcome: RaceOutcome;
  onReplay: () => void;
  onBackToLobby: () => void;
}

const CONFETTI_PIECES = [
  { left: '6%', delay: '0s', duration: '2.6s', color: '#F59E0B' },
  { left: '14%', delay: '0.3s', duration: '2.9s', color: '#10B981' },
  { left: '23%', delay: '0.15s', duration: '2.5s', color: '#EC4899' },
  { left: '34%', delay: '0.45s', duration: '3.1s', color: '#38BDF8' },
  { left: '46%', delay: '0.1s', duration: '2.7s', color: '#FACC15' },
  { left: '58%', delay: '0.35s', duration: '2.8s', color: '#A855F7' },
  { left: '69%', delay: '0.2s', duration: '3.0s', color: '#34D399' },
  { left: '79%', delay: '0.5s', duration: '2.6s', color: '#FB7185' },
  { left: '88%', delay: '0.25s', duration: '2.9s', color: '#60A5FA' },
  { left: '94%', delay: '0.4s', duration: '2.7s', color: '#FBBF24' },
];

function formatRaceTime(totalSeconds: number): string {
  const safe = Math.max(0, Math.round(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function getPlacementHeadline(placement: 1 | 2 | 3 | 4): string {
  switch (placement) {
    case 1:
      return '1º Lugar — Campeão da Pista!';
    case 2:
      return '2º Lugar — Vice-Campeão!';
    case 3:
      return '3º Lugar — Pódio Garantido!';
    default:
      return 'Corrida Concluída — Continue Acelerando!';
  }
}

export const VictoryModal: React.FC<VictoryModalProps> = ({
  outcome,
  onReplay,
  onBackToLobby,
}) => {
  const racer = getRacerById(outcome.racerId);
  const gradeInfo = GRADE_META[outcome.grade];
  const missedAnswers = outcome.answers.filter((a) => !a.isCorrect);
  const uniqueBnccCodes = Array.from(
    new Set(outcome.answers.map((a) => a.question.bnccCode))
  );
  const isPodium = outcome.placement <= 3;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#140C24]/80 backdrop-blur-sm p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="victory-title"
    >
      {/* Celebratory confetti for podium finishes */}
      {isPodium && (
        <div
          className="pointer-events-none fixed inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {CONFETTI_PIECES.map((piece, idx) => (
            <span
              key={idx}
              className="animate-confetti-fall absolute -top-4 w-3 h-5 rounded-sm opacity-90"
              style={{
                left: piece.left,
                backgroundColor: piece.color,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
              }}
            />
          ))}
        </div>
      )}

      <div className="relative w-full max-w-2xl bg-[#FFFDF9] text-[#1F1635] rounded-3xl border-4 border-[#2A183D] shadow-2xl overflow-hidden my-auto max-h-[94dvh] flex flex-col">
        {/* Checkered Racing Header Banner */}
        <div className="shrink-0 bg-[#231438] text-white px-5 sm:px-7 pt-5 pb-4 border-b-4 border-[#F59E0B] relative">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <div className="animate-medal-pop shrink-0">
              <TrophyEmblem
                placement={outcome.placement}
                className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-lg"
              />
            </div>

            <div className="flex-1 text-center sm:text-left min-w-0">
              <h2
                id="victory-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-amber-300 leading-tight"
              >
                {getPlacementHeadline(outcome.placement)}
              </h2>
              <p className="mt-1 text-sm sm:text-base font-bold text-purple-100">
                {racer.name} · {gradeInfo.label} · {gradeInfo.trackName}
              </p>

              {/* Star Rating */}
              <div
                className="mt-2.5 flex items-center justify-center sm:justify-start gap-1.5"
                aria-label={`${outcome.stars} de 3 estrelas`}
              >
                {[1, 2, 3].map((starIndex) => {
                  const earned = starIndex <= outcome.stars;
                  return (
                    <Star
                      key={starIndex}
                      className={`w-7 h-7 transition-transform ${
                        earned
                          ? 'text-amber-400 fill-amber-400 drop-shadow'
                          : 'text-purple-400/40 fill-transparent'
                      }`}
                    />
                  );
                })}
              </div>
            </div>

            {/* Pilot Kart Showcase */}
            <div className="hidden sm:flex shrink-0 items-center justify-center bg-white/10 rounded-2xl px-3 py-2 border border-white/15">
              <RacerKartSprite racer={racer} className="w-28 h-16" />
            </div>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 space-y-5">
          {/* 4 Numeric Telemetry Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-[#F5F0FA] border-2 border-[#E3D5F3] px-3.5 py-3 text-center">
              <div className="text-xs font-extrabold uppercase tracking-wide text-[#5B457A]">
                Pontos
              </div>
              <div className="mt-0.5 font-display text-2xl font-bold text-[#1F1635] tabular-nums">
                {outcome.score}
              </div>
            </div>

            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#BBF7D0] px-3.5 py-3 text-center">
              <div className="text-xs font-extrabold uppercase tracking-wide text-[#166534]">
                Acertos
              </div>
              <div className="mt-0.5 font-display text-2xl font-bold text-[#14532D] tabular-nums">
                {outcome.correctCount}/{outcome.totalQuestions}
              </div>
            </div>

            <div className="rounded-2xl bg-[#FFFBEB] border-2 border-[#FDE68A] px-3.5 py-3 text-center">
              <div className="text-xs font-extrabold uppercase tracking-wide text-[#92400E]">
                Melhor Combo
              </div>
              <div className="mt-0.5 font-display text-2xl font-bold text-[#78350F] tabular-nums">
                {outcome.bestStreak}x
              </div>
            </div>

            <div className="rounded-2xl bg-[#EFF6FF] border-2 border-[#BFDBFE] px-3.5 py-3 text-center">
              <div className="text-xs font-extrabold uppercase tracking-wide text-[#1E40AF]">
                Tempo
              </div>
              <div className="mt-0.5 font-display text-2xl font-bold text-[#1E3A8A] tabular-nums">
                {formatRaceTime(outcome.elapsedSeconds)}
              </div>
            </div>
          </div>

          {/* Unboxed BNCC Skills Summary */}
          <p className="text-xs sm:text-sm font-bold text-[#4C3B69] leading-relaxed">
            <span className="text-[#1F1635] font-extrabold">
              Habilidades BNCC praticadas:{' '}
            </span>
            <span className="tabular-nums">{uniqueBnccCodes.join(' · ')}</span>
          </p>

          {/* Review of Missed Challenges */}
          {missedAnswers.length > 0 ? (
            <section
              aria-label="Revisão dos Desafios"
              className="rounded-2xl bg-[#FFF7ED] border-2 border-[#FED7AA] p-4 space-y-3"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-base sm:text-lg font-bold text-[#9A3412]">
                  Revisão dos Desafios
                </h3>
                <span className="text-xs font-extrabold text-[#9A3412] tabular-nums">
                  {missedAnswers.length}{' '}
                  {missedAnswers.length === 1 ? 'questão' : 'questões'} para
                  revisar
                </span>
              </div>

              <div className="space-y-2.5 max-h-52 overflow-y-auto pr-1">
                {missedAnswers.map((item, idx) => {
                  const correctOption =
                    item.question.options[item.question.correctIndex];
                  return (
                    <div
                      key={`${item.question.id}-${idx}`}
                      className="rounded-xl bg-white border border-[#FDBA74] p-3 text-sm space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold text-[#6D28D9]">
                          {item.question.unit} · {item.question.bnccCode}
                        </span>
                      </div>
                      <p className="font-extrabold text-[#1F1635] leading-snug">
                        {item.question.prompt}
                      </p>
                      <p className="text-xs sm:text-sm font-bold text-[#15803D]">
                        Resposta correta: {correctOption}
                      </p>
                      <p className="text-xs text-[#4C3B69] font-semibold leading-relaxed">
                        {item.question.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>
          ) : (
            <div className="rounded-2xl bg-[#ECFDF5] border-2 border-[#86EFAC] px-4 py-3 text-center">
              <p className="font-display text-base sm:text-lg font-bold text-[#166534]">
                Volta perfeita! Você acertou todos os desafios de Matemática da
                pista.
              </p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="shrink-0 bg-[#F8F4FC] border-t-2 border-[#E5DAF3] px-5 sm:px-7 py-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3">
          <button
            type="button"
            onClick={onBackToLobby}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-2xl bg-white hover:bg-[#F3EBFA] text-[#2A183D] border-2 border-[#CBB6E8] font-extrabold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-4 focus-visible:outline-amber-400"
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>Trocar Ano ou Piloto</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#059669] hover:bg-[#047857] text-white border-b-4 border-[#065F46] font-display font-bold text-base sm:text-lg shadow-md transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-4 focus-visible:outline-amber-400"
          >
            <RotateCcw className="w-5 h-5 shrink-0" />
            <span>Correr Novamente</span>
          </button>
        </div>
      </div>
    </div>
  );
};
