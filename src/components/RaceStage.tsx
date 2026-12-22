import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnswerLogItem,
  GRADE_META,
  GradeLevel,
  RACE_MODE_CONFIG,
  RACERS,
  RaceMode,
  RaceOutcome,
  RacerId,
  UnitFilter,
  calculateRaceResult,
  getRacerById,
} from '../game/types';
import { buildRaceDeck } from '../game/bnccQuestions';
import { soundEngine } from '../game/sound';
import { MathVisual, RacerKartSprite } from './GameSprites';
import { ArrowRight, CheckCircle2, Flame, XCircle } from 'lucide-react';

export interface RaceHudTelemetry {
  placement: 1 | 2 | 3 | 4;
  currentQuestion: number;
  totalQuestions: number;
  streak: number;
}

interface RaceStageProps {
  grade: GradeLevel;
  racerId: RacerId;
  unitFilter: UnitFilter;
  mode: RaceMode;
  onTelemetryChange: (telemetry: RaceHudTelemetry) => void;
  onComplete: (outcome: RaceOutcome) => void;
}

type RacePhase = 'COUNTDOWN' | 'RACING' | 'FINISHING';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const RaceStage: React.FC<RaceStageProps> = ({
  grade,
  racerId,
  unitFilter,
  mode,
  onTelemetryChange,
  onComplete,
}) => {
  const totalQuestions = RACE_MODE_CONFIG[mode].questions;
  const gradeInfo = GRADE_META[grade];
  const playerRacer = useMemo(() => getRacerById(racerId), [racerId]);
  const rivals = useMemo(
    () => RACERS.filter((r) => r.id !== racerId).slice(0, 3),
    [racerId]
  );
  const allRacers = useMemo(
    () => [playerRacer, ...rivals],
    [playerRacer, rivals]
  );

  const deck = useMemo(
    () => buildRaceDeck(grade, unitFilter, totalQuestions),
    [grade, unitFilter, totalQuestions]
  );

  const [phase, setPhase] = useState<RacePhase>('COUNTDOWN');
  const [countdownText, setCountdownText] = useState<string>('3');
  const [qIndex, setQIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [answers, setAnswers] = useState<AnswerLogItem[]>([]);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [kartFx, setKartFx] = useState<'idle' | 'boost' | 'skid'>('idle');
  const [callout, setCallout] = useState<{ text: string; tone: 'turbo' | 'skid' } | null>(null);

  // Refs for smooth 60fps requestAnimationFrame loop
  const trackInnerRef = useRef<HTMLDivElement | null>(null);
  const kartRefs = useRef<(HTMLDivElement | null)[]>([null, null, null, null]);
  const positionsRef = useRef<[number, number, number, number]>([3, 3, 3, 3]);
  const playerTargetRef = useRef<number>(3);
  const rivalTargetsRef = useRef<[number, number, number]>([3, 3, 3]);
  const finishTargetsRef = useRef<[number, number, number, number] | null>(null);
  const phaseRef = useRef<RacePhase>('COUNTDOWN');
  const raceStartRef = useRef<number>(0);
  const lastTelemetryRef = useRef<RaceHudTelemetry>({
    placement: 1,
    currentQuestion: 1,
    totalQuestions,
    streak: 0,
  });
  const streakRef = useRef<number>(0);
  const qIndexRef = useRef<number>(0);
  const advanceTimerRef = useRef<number | null>(null);
  const fxTimerRef = useRef<number | null>(null);
  const completedRef = useRef<boolean>(false);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    streakRef.current = streak;
  }, [streak]);

  useEffect(() => {
    qIndexRef.current = qIndex;
  }, [qIndex]);

  const clearPendingTimers = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
    if (fxTimerRef.current !== null) {
      window.clearTimeout(fxTimerRef.current);
      fxTimerRef.current = null;
    }
  }, []);

  // Countdown sequence: 3 -> 2 -> 1 -> JÁ!
  useEffect(() => {
    const timers: number[] = [];
    setPhase('COUNTDOWN');
    setCountdownText('3');
    soundEngine.playCountdownBeep(false);

    timers.push(
      window.setTimeout(() => {
        setCountdownText('2');
        soundEngine.playCountdownBeep(false);
      }, 650)
    );
    timers.push(
      window.setTimeout(() => {
        setCountdownText('1');
        soundEngine.playCountdownBeep(false);
      }, 1300)
    );
    timers.push(
      window.setTimeout(() => {
        setCountdownText('JÁ!');
        soundEngine.playCountdownBeep(true);
      }, 1950)
    );
    timers.push(
      window.setTimeout(() => {
        raceStartRef.current = performance.now();
        setPhase('RACING');
      }, 2450)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
      clearPendingTimers();
    };
  }, [clearPendingTimers]);

  // 60fps Track Physics & GPU Transform Loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    // Calibrated rival drift speeds (% of track per second)
    const rivalBaseSpeeds = [1.55, 1.32, 1.12];
    const rivalPhases = [0.4, 2.1, 4.2];

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const pos = positionsRef.current;
      const currentPhase = phaseRef.current;

      if (currentPhase === 'RACING') {
        // Player smoothly approaches their target progress
        const playerTarget = playerTargetRef.current;
        pos[0] += (playerTarget - pos[0]) * Math.min(1, dt * 5.2);

        // Rivals glide ahead continuously with gentle pace variation, capped at 85% until final finish
        for (let i = 0; i < 3; i++) {
          const wave = 1 + 0.22 * Math.sin(now * 0.0018 + rivalPhases[i]);
          const maxCap = 85 - i * 1.6;
          // Blend gently between time drift and question-anchored rival target
          const nextRivalTarget = Math.min(
            maxCap,
            rivalTargetsRef.current[i] + rivalBaseSpeeds[i] * wave * dt
          );
          rivalTargetsRef.current[i] = nextRivalTarget;
          pos[i + 1] += (nextRivalTarget - pos[i + 1]) * Math.min(1, dt * 3.5);
        }
      } else if (currentPhase === 'FINISHING' && finishTargetsRef.current) {
        const targets = finishTargetsRef.current;
        for (let i = 0; i < 4; i++) {
          pos[i] += (targets[i] - pos[i]) * Math.min(1, dt * 5.5);
        }
      }

      // Apply GPU-composited translate3d to each kart element
      const trackWidth = trackInnerRef.current?.clientWidth ?? 600;
      const kartApproxWidth = trackWidth < 520 ? 84 : 112;
      const usableWidth = Math.max(120, trackWidth - kartApproxWidth - 12);

      for (let i = 0; i < 4; i++) {
        const el = kartRefs.current[i];
        if (el) {
          const clampedPct = Math.max(0, Math.min(100, pos[i]));
          const px = (clampedPct / 100) * usableWidth;
          el.style.transform = `translate3d(${px.toFixed(1)}px, 0, 0)`;
        }
      }

      // Calculate live placement (1..4) for player
      let aheadCount = 0;
      for (let i = 1; i < 4; i++) {
        if (pos[i] > pos[0] + 0.2) aheadCount++;
      }
      const livePlacement = (aheadCount + 1) as 1 | 2 | 3 | 4;
      const currentQuestion = Math.min(totalQuestions, qIndexRef.current + 1);
      const currentStreak = streakRef.current;

      const prev = lastTelemetryRef.current;
      if (
        prev.placement !== livePlacement ||
        prev.currentQuestion !== currentQuestion ||
        prev.streak !== currentStreak
      ) {
        const updated: RaceHudTelemetry = {
          placement: livePlacement,
          currentQuestion,
          totalQuestions,
          streak: currentStreak,
        };
        lastTelemetryRef.current = updated;
        onTelemetryChange(updated);
      }

      rafId = window.requestAnimationFrame(step);
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [onTelemetryChange, totalQuestions]);

  const finishRace = useCallback(
    (finalAnswers: AnswerLogItem[], finalBestStreak: number) => {
      if (completedRef.current) return;
      completedRef.current = true;
      clearPendingTimers();

      const correctCount = finalAnswers.filter((a) => a.isCorrect).length;
      const ratio = correctCount / totalQuestions;

      // Determine fair final placement combining track progress and accuracy
      const pos = positionsRef.current;
      let ahead = 0;
      for (let i = 1; i < 4; i++) {
        if (pos[i] > pos[0] + 0.5) ahead++;
      }
      let placement = (ahead + 1) as 1 | 2 | 3 | 4;
      if (ratio >= 0.85) placement = 1;
      else if (ratio >= 0.7 && placement > 2) placement = 2;
      else if (ratio >= 0.5 && placement > 3) placement = 3;

      // Choreograph finish line crossing positions according to placement
      const finishSlots = [97, 92, 87, 82];
      const playerFinish = finishSlots[placement - 1];
      const rivalSlots = finishSlots.filter((_, idx) => idx !== placement - 1);
      finishTargetsRef.current = [
        playerFinish,
        rivalSlots[0],
        rivalSlots[1],
        rivalSlots[2],
      ];

      setPhase('FINISHING');
      soundEngine.playFinishFanfare(placement);

      const elapsedSeconds = Math.max(
        1,
        Math.round((performance.now() - (raceStartRef.current || performance.now())) / 1000)
      );
      const { stars, score } = calculateRaceResult(
        correctCount,
        totalQuestions,
        finalBestStreak,
        placement
      );

      advanceTimerRef.current = window.setTimeout(() => {
        onComplete({
          grade,
          racerId,
          unitFilter,
          mode,
          placement,
          correctCount,
          totalQuestions,
          bestStreak: finalBestStreak,
          score,
          stars,
          elapsedSeconds,
          answers: finalAnswers,
        });
      }, 950);
    },
    [clearPendingTimers, grade, mode, onComplete, racerId, totalQuestions, unitFilter]
  );

  const handleAdvance = useCallback(
    (latestAnswers?: AnswerLogItem[], latestBestStreak?: number) => {
      if (phaseRef.current !== 'RACING') return;
      clearPendingTimers();

      const ansList = latestAnswers ?? answers;
      const best = latestBestStreak ?? bestStreak;

      if (qIndex + 1 >= deck.length) {
        finishRace(ansList, best);
      } else {
        setQIndex((prev) => prev + 1);
        setSelectedIndex(null);
        setKartFx('idle');
        setCallout(null);
      }
    },
    [answers, bestStreak, clearPendingTimers, deck.length, finishRace, qIndex]
  );

  const currentQuestion = deck[qIndex] ?? deck[0];

  const handleSelectOption = useCallback(
    (optionIdx: number) => {
      if (phaseRef.current !== 'RACING') return;
      if (selectedIndex !== null) return;
      if (!currentQuestion) return;

      const isCorrect = optionIdx === currentQuestion.correctIndex;
      setSelectedIndex(optionIdx);

      const nextStreak = isCorrect ? streak + 1 : 0;
      const nextBestStreak = Math.max(bestStreak, nextStreak);
      setStreak(nextStreak);
      setBestStreak(nextBestStreak);

      const nextAnswers: AnswerLogItem[] = [
        ...answers,
        {
          question: currentQuestion,
          selectedIndex: optionIdx,
          isCorrect,
        },
      ];
      setAnswers(nextAnswers);

      const baseStep = 82 / totalQuestions;

      if (isCorrect) {
        const comboBonus = Math.min(3.5, nextStreak * 0.7);
        playerTargetRef.current = Math.min(89, playerTargetRef.current + baseStep * 1.12 + comboBonus);
        // Rivals also make modest progress per turn so the race stays tense
        rivalTargetsRef.current = [
          Math.min(85, rivalTargetsRef.current[0] + baseStep * 0.86),
          Math.min(83, rivalTargetsRef.current[1] + baseStep * 0.78),
          Math.min(81, rivalTargetsRef.current[2] + baseStep * 0.7),
        ];

        soundEngine.playTurboBoost(nextStreak);
        setKartFx('boost');
        setCallout({
          text: nextStreak >= 2 ? `TURBO x${nextStreak}!` : 'TURBO!',
          tone: 'turbo',
        });
      } else {
        playerTargetRef.current = Math.min(84, playerTargetRef.current + baseStep * 0.35);
        // Rivals surge slightly on a mistake so overtaking feels real
        rivalTargetsRef.current = [
          Math.min(85, rivalTargetsRef.current[0] + baseStep * 1.18),
          Math.min(83, rivalTargetsRef.current[1] + baseStep * 1.05),
          Math.min(81, rivalTargetsRef.current[2] + baseStep * 0.94),
        ];

        soundEngine.playSkidWrong();
        setKartFx('skid');
        setCallout({ text: 'DERRAPOU!', tone: 'skid' });
      }

      fxTimerRef.current = window.setTimeout(() => {
        setKartFx('idle');
      }, 900);

      const delay = isCorrect ? 1450 : 3200;
      advanceTimerRef.current = window.setTimeout(() => {
        handleAdvance(nextAnswers, nextBestStreak);
      }, delay);
    },
    [answers, bestStreak, currentQuestion, handleAdvance, selectedIndex, streak, totalQuestions]
  );

  // Keyboard shortcuts: 1-4 / A-D to answer, Enter / Space to advance
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (phaseRef.current !== 'RACING') return;
      const key = e.key.toLowerCase();

      if (selectedIndex === null) {
        if (key === '1' || key === 'a') handleSelectOption(0);
        else if (key === '2' || key === 'b') handleSelectOption(1);
        else if (key === '3' || key === 'c') handleSelectOption(2);
        else if (key === '4' || key === 'd') handleSelectOption(3);
      } else if (key === 'enter' || key === ' ') {
        e.preventDefault();
        handleAdvance();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAdvance, handleSelectOption, selectedIndex]);

  const isAnswered = selectedIndex !== null;
  const isCorrectAnswer =
    isAnswered && selectedIndex === currentQuestion.correctIndex;
  const isMoving = phase === 'RACING' || phase === 'FINISHING';

  return (
    <div className="flex-1 min-h-0 flex flex-col bg-[#FFF8F0]">
      {/* UPPER VIEWPORT: Live 4-Lane Racing Track */}
      <section
        aria-label="Pista de corrida ao vivo"
        className="relative shrink-0 h-[36dvh] min-h-[210px] max-h-[300px] bg-[#1D172B] overflow-hidden flex flex-col justify-between border-b-4 border-[#F59E0B] select-none"
      >
        {/* Top Stadium Banner & Red-White Racing Curb */}
        <div className="shrink-0">
          <div className="bg-[#291E40] px-4 py-1 flex items-center justify-between text-[11px] sm:text-xs font-extrabold text-[#DDD0F4]">
            <span className="truncate">
              Circuito: <strong className="text-white">{gradeInfo.trackName}</strong>
            </span>
            <span className="whitespace-nowrap tabular-nums text-amber-300">
              Piloto: {playerRacer.name} #{playerRacer.number}
            </span>
          </div>
          <div
            className="h-2 w-full"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, #EF4444 0 22px, #FFFFFF 22px 44px)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* Asphalt 4-Lane Track */}
        <div ref={trackInnerRef} className="relative flex-1 bg-[#2A2538] flex flex-col justify-evenly overflow-hidden">
          {/* Animated road center stripes */}
          {[1, 2, 3].map((divider) => (
            <div
              key={divider}
              className="pointer-events-none absolute left-0 right-0 h-[2px] overflow-hidden"
              style={{ top: `${divider * 25}%` }}
              aria-hidden="true"
            >
              <div
                className={`h-full w-[200%] ${isMoving ? 'animate-road-scroll' : ''}`}
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, rgba(255,255,255,0.28) 0 26px, transparent 26px 56px)',
                }}
              />
            </div>
          ))}

          {/* Start Line */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 left-[5%] w-2 opacity-40"
            style={{
              backgroundImage:
                'repeating-linear-gradient(180deg, #FFFFFF 0 8px, #111827 8px 16px)',
            }}
            aria-hidden="true"
          />

          {/* Checkered Finish Line */}
          <div
            className="pointer-events-none absolute top-0 bottom-0 right-[6%] w-4 sm:w-5 shadow-md"
            style={{
              backgroundImage:
                'conic-gradient(#FFFFFF 90deg, #111827 90deg 180deg, #FFFFFF 180deg 270deg, #111827 270deg)',
              backgroundSize: '12px 12px',
            }}
            aria-hidden="true"
          />

          {/* 4 Lanes */}
          {allRacers.map((racer, laneIdx) => {
            const isPlayer = laneIdx === 0;
            return (
              <div
                key={racer.id}
                className={`relative h-1/4 flex items-center ${
                  isPlayer ? 'bg-[#F59E0B]/12' : ''
                }`}
              >
                {/* Left Lane Nameplate */}
                <span
                  className={`pointer-events-none absolute left-2 z-10 text-[10px] sm:text-[11px] font-black uppercase tracking-wide px-1.5 py-0.5 rounded ${
                    isPlayer
                      ? 'bg-[#F59E0B] text-[#1E1433]'
                      : 'bg-[#171226]/75 text-[#C5B8DF]'
                  }`}
                >
                  {isPlayer ? 'VOCÊ' : racer.name.split(' ')[0]}
                </span>

                {/* GPU-positioned Kart Wrapper */}
                <div
                  ref={(el) => {
                    kartRefs.current[laneIdx] = el;
                  }}
                  className="will-change-transform z-20 flex items-center"
                  style={{ transform: 'translate3d(18px, 0, 0)' }}
                >
                  <RacerKartSprite
                    racer={racer}
                    moving={isMoving}
                    boosting={isPlayer && kartFx === 'boost'}
                    skidding={isPlayer && kartFx === 'skid'}
                    className="w-[82px] sm:w-[108px] h-auto drop-shadow-[0_4px_4px_rgba(0,0,0,0.45)]"
                  />
                </div>
              </div>
            );
          })}

          {/* Floating Boost / Skid Callout */}
          {callout && phase === 'RACING' && (
            <div
              key={`${qIndex}-${callout.text}`}
              className={`pointer-events-none absolute top-2.5 right-10 sm:right-14 z-30 px-3.5 py-1.5 rounded-xl font-display text-sm sm:text-base font-bold shadow-lg flex items-center gap-1.5 animate-countdown-pop ${
                callout.tone === 'turbo'
                  ? 'bg-[#10B981] text-white'
                  : 'bg-[#F59E0B] text-[#1E1433]'
              }`}
            >
              {callout.tone === 'turbo' && <Flame className="w-4 h-4 fill-amber-300 text-amber-200" />}
              {callout.text}
            </div>
          )}

          {/* Countdown Overlay */}
          {phase === 'COUNTDOWN' && (
            <div className="absolute inset-0 z-40 bg-[#120B21]/65 backdrop-blur-[1px] flex flex-col items-center justify-center">
              <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-amber-300 mb-1">
                Prepare o motor!
              </span>
              <div
                key={countdownText}
                className="font-display text-6xl sm:text-7xl font-bold text-white drop-shadow-[0_4px_12px_rgba(245,158,11,0.75)] animate-countdown-pop"
              >
                {countdownText}
              </div>
            </div>
          )}

          {/* Finish Line Overlay */}
          {phase === 'FINISHING' && (
            <div className="absolute inset-0 z-40 bg-[#120B21]/45 flex items-center justify-center">
              <div className="font-display text-3xl sm:text-5xl font-bold text-amber-300 drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)] animate-countdown-pop">
                Bandeira Quadriculada!
              </div>
            </div>
          )}
        </div>

        {/* Bottom Red-White Racing Curb */}
        <div
          className="h-2 w-full shrink-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, #FFFFFF 0 22px, #EF4444 22px 44px)',
          }}
          aria-hidden="true"
        />
      </section>

      {/* LOWER VIEWPORT: Math Challenge Cockpit */}
      <main className="flex-1 min-h-0 overflow-y-auto px-3 sm:px-6 py-3 sm:py-4 flex flex-col items-center justify-center">
        <div className="w-full max-w-4xl bg-white border-2 border-[#E6D6C4] rounded-2xl shadow-sm p-4 sm:p-5 flex flex-col gap-3.5">
          {/* Unboxed Question Header Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE3D5] pb-2.5 text-xs sm:text-sm font-extrabold text-[#5D4C7A]">
            <span>
              {gradeInfo.label} · {currentQuestion.unit} ·{' '}
              <span className="text-[#1E1433]">{currentQuestion.bnccCode}</span>
            </span>
            <span className="tabular-nums text-[#1E1433]">
              Desafio {qIndex + 1} de {totalQuestions}
            </span>
          </div>

          {/* Prompt + Optional Math Diagram */}
          <div
            className={`flex flex-col ${
              currentQuestion.visual ? 'md:flex-row md:items-center md:justify-between' : ''
            } gap-3.5`}
          >
            <h2 className="font-display text-lg sm:text-2xl font-bold text-[#1E1433] leading-snug flex-1">
              {currentQuestion.prompt}
            </h2>

            {currentQuestion.visual && (
              <div className="shrink-0 self-center md:self-auto bg-[#FFFDF9] border border-[#EAE0D5] rounded-xl p-2">
                <MathVisual visual={currentQuestion.visual} />
              </div>
            )}
          </div>

          {/* 4 Answer Options Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
            {currentQuestion.options.map((optionText, idx) => {
              const isThisSelected = selectedIndex === idx;
              const isThisCorrect = idx === currentQuestion.correctIndex;

              let buttonStyles =
                'bg-[#FFFDF9] hover:bg-[#FFF3E3] text-[#1F1635] border-[#DFCFC0] hover:border-[#7C3AED] shadow-[0_2px_0_#DFCFC0]';
              let badgeStyles = 'bg-[#EFE6FA] text-[#4C1D95]';

              if (isAnswered) {
                if (isThisCorrect) {
                  buttonStyles =
                    'bg-[#ECFDF5] text-[#064E3B] border-[#10B981] shadow-[0_2px_0_#10B981]';
                  badgeStyles = 'bg-[#10B981] text-white';
                } else if (isThisSelected && !isThisCorrect) {
                  buttonStyles =
                    'bg-[#FEF2F2] text-[#7F1D1D] border-[#EF4444] shadow-[0_2px_0_#EF4444]';
                  badgeStyles = 'bg-[#EF4444] text-white';
                } else {
                  buttonStyles =
                    'bg-[#F9F6F2] text-[#8B7E9E] border-[#EAE2D9] opacity-65';
                  badgeStyles = 'bg-[#E9E2F0] text-[#7A6C91]';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={phase !== 'RACING' || isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`min-h-[54px] rounded-xl border-2 px-3.5 py-2.5 text-left transition-all flex items-center gap-3 cursor-pointer disabled:cursor-default focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${buttonStyles}`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg font-display text-sm font-bold flex items-center justify-center shrink-0 ${badgeStyles}`}
                  >
                    {OPTION_LETTERS[idx]}
                  </span>
                  <span className="text-sm sm:text-base font-extrabold leading-snug">
                    {optionText}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & BNCC Explanation Strip */}
          {isAnswered ? (
            <div
              role="status"
              aria-live="polite"
              className={`rounded-xl border-2 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                isCorrectAnswer
                  ? 'bg-[#ECFDF5] border-[#6EE7B7] text-[#064E3B]'
                  : 'bg-[#FFFBEB] border-[#FCD34D] text-[#78350F]'
              }`}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                {isCorrectAnswer ? (
                  <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <XCircle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <p className="text-xs sm:text-sm font-extrabold leading-snug">
                  {isCorrectAnswer
                    ? `Turbo ativado! ${currentQuestion.explanation}`
                    : `Resposta correta: ${currentQuestion.options[currentQuestion.correctIndex]}. ${currentQuestion.explanation}`}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleAdvance()}
                className="min-h-[40px] px-4 py-2 rounded-xl bg-[#1E1433] hover:bg-[#322154] text-white text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-4 focus-visible:outline-[#F59E0B]"
              >
                {qIndex + 1 >= deck.length ? 'Ver Pódio' : 'Próximo'}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <p className="text-xs font-bold text-[#7A6A94] text-center">
              {phase === 'COUNTDOWN'
                ? 'Aguarde o sinal verde para acelerar...'
                : 'Dica: você também pode usar as teclas A–D ou 1–4 no teclado.'}
            </p>
          )}
        </div>
      </main>
    </div>
  );
};
