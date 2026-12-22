import React from 'react';
import {
  GRADE_META,
  GRADES,
  GradeLevel,
  MATH_UNITS,
  RACE_MODE_CONFIG,
  RACERS,
  RaceMode,
  RacerId,
  SavedRaceRecords,
  UnitFilter,
  getRacerById,
} from '../game/types';
import { RacerAvatar, RacerKartSprite } from './GameSprites';
import heroBg from '../assets/images/corrida_doce_hero_bg_1797255520558.jpg';
import { Flag, Star, Trophy } from 'lucide-react';

interface TitleScreenProps {
  selectedGrade: GradeLevel;
  selectedRacer: RacerId;
  unitFilter: UnitFilter;
  raceMode: RaceMode;
  records: SavedRaceRecords;
  onSelectGrade: (grade: GradeLevel) => void;
  onSelectRacer: (racerId: RacerId) => void;
  onSelectUnit: (unit: UnitFilter) => void;
  onSelectMode: (mode: RaceMode) => void;
  onStartRace: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  selectedGrade,
  selectedRacer,
  unitFilter,
  raceMode,
  records,
  onSelectGrade,
  onSelectRacer,
  onSelectUnit,
  onSelectMode,
  onStartRace,
}) => {
  const activeGrade = GRADE_META[selectedGrade];
  const activeRacer = getRacerById(selectedRacer);

  const completedGrades = GRADES.filter((g) => records[g]?.completed).length;
  const totalStars = GRADES.reduce((sum, g) => sum + (records[g]?.bestStars ?? 0), 0);

  return (
    <div className="relative min-h-dvh lg:h-dvh w-screen overflow-y-auto lg:overflow-hidden flex flex-col bg-[#FFF8F0] text-[#1F1635]">
      {/* Subtle racing backdrop */}
      <div
        className="pointer-events-none fixed inset-0 bg-cover bg-center opacity-20"
        style={{ backgroundImage: `url(${heroBg})` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#FFF8F0]/90 via-[#FFF8F0]/85 to-[#FCEBD8]/92"
        aria-hidden="true"
      />

      {/* Main Container */}
      <div className="relative z-10 flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-between gap-4">
        {/* Top Header Row */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b-2 border-[#E7D7C5] pb-3">
          <div className="min-w-0">
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#1E1433] leading-tight">
              Corrida Matemática <span className="text-[#E11D48]">BNCC</span>
            </h1>
            <p className="text-sm sm:text-base font-bold text-[#4B3F66] mt-0.5">
              Escolha o ano escolar e seu piloto para acelerar resolvendo desafios de Matemática.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm font-extrabold text-[#3B2A5E] tabular-nums shrink-0">
            <span className="inline-flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-[#D97706]" aria-hidden="true" />
              {completedGrades}/9 anos
            </span>
            <span className="text-[#B5A3C9]" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-1">
              <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
              {totalStars}/27 estrelas
            </span>
          </div>
        </header>

        {/* Balanced 2-Column Lobby Grid */}
        <main className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-5 items-stretch flex-1 min-h-0">
          {/* Left Column: 1º ao 9º ano Selector */}
          <section
            aria-labelledby="grade-heading"
            className="lg:col-span-6 bg-white/95 border-2 border-[#E5D5C3] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3.5"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h2
                  id="grade-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1E1433]"
                >
                  1. Escolha o Ano Escolar
                </h2>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#6B5B8A]">
                  Ensino Fundamental · BNCC
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-2.5" role="radiogroup" aria-label="Ano escolar">
                {GRADES.map((grade) => {
                  const meta = GRADE_META[grade];
                  const rec = records[grade];
                  const isSelected = selectedGrade === grade;
                  const shortSegment = meta.segment === 'Anos Iniciais' ? 'Iniciais' : 'Finais';

                  return (
                    <button
                      key={grade}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectGrade(grade)}
                      className={`group relative rounded-xl px-2.5 py-2.5 sm:py-3 text-left transition-all cursor-pointer min-h-[68px] flex flex-col justify-between border-2 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                        isSelected
                          ? 'bg-[#1E1433] text-white border-[#F59E0B] shadow-md -translate-y-0.5'
                          : 'bg-[#FFFDF9] hover:bg-[#FFF5E8] text-[#1F1635] border-[#E6D8C8] hover:border-[#C7B0D9]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-display text-base sm:text-lg font-bold leading-none">
                          {meta.label}
                        </span>
                        {rec?.completed ? (
                          <span
                            className={`text-[11px] font-black tabular-nums ${
                              isSelected ? 'text-amber-300' : 'text-[#B45309]'
                            }`}
                          >
                            {rec.bestPlacement}º
                          </span>
                        ) : (
                          <span
                            className="w-2.5 h-2.5 rounded-full shrink-0"
                            style={{ backgroundColor: meta.accentColor }}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-1 mt-1.5">
                        <span
                          className={`text-[11px] font-bold ${
                            isSelected ? 'text-[#D6C7F0]' : 'text-[#6A5A88]'
                          }`}
                        >
                          {shortSegment}
                        </span>
                        {rec?.completed && (
                          <span className="inline-flex items-center gap-0.5" aria-label={`${rec.bestStars} estrelas`}>
                            {[1, 2, 3].map((n) => (
                              <Star
                                key={n}
                                className={`w-3 h-3 ${
                                  n <= rec.bestStars
                                    ? 'text-[#F59E0B] fill-[#F59E0B]'
                                    : isSelected
                                      ? 'text-white/25'
                                      : 'text-[#D7CBE3]'
                                }`}
                              />
                            ))}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Grade Curriculum Summary */}
            <div className="rounded-xl bg-[#F8F3EC] border border-[#E5D5C3] px-3.5 py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <p className="font-display text-base font-bold text-[#1E1433]">
                  {activeGrade.trackName}
                </p>
                <p className="text-xs font-extrabold text-[#6A5A88]">
                  {activeGrade.segment} · {activeGrade.ageRange}
                </p>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#44365F] mt-1 leading-snug">
                Conteúdos BNCC: {activeGrade.topicsSummary}
              </p>
            </div>
          </section>

          {/* Right Column: Pilot & Kart Selector */}
          <section
            aria-labelledby="racer-heading"
            className="lg:col-span-6 bg-white/95 border-2 border-[#E5D5C3] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col justify-between gap-3.5"
          >
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h2
                  id="racer-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1E1433]"
                >
                  2. Escolha seu Piloto
                </h2>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#6B5B8A]">
                  6 karts disponíveis
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5" role="radiogroup" aria-label="Piloto da corrida">
                {RACERS.map((racer) => {
                  const isSelected = selectedRacer === racer.id;
                  return (
                    <button
                      key={racer.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => onSelectRacer(racer.id)}
                      className={`rounded-xl px-2.5 py-2.5 text-left transition-all cursor-pointer border-2 flex flex-col items-center justify-between focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B] ${
                        isSelected
                          ? 'bg-[#1E1433] text-white border-[#F59E0B] shadow-md -translate-y-0.5'
                          : 'bg-[#FFFDF9] hover:bg-[#FFF5E8] text-[#1F1635] border-[#E6D8C8] hover:border-[#C7B0D9]'
                      }`}
                    >
                      <div className="w-full flex items-center justify-between text-[11px] font-black">
                        <span
                          className={isSelected ? 'text-amber-300' : 'text-[#6A5A88]'}
                        >
                          #{racer.number}
                        </span>
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: racer.primaryColor }}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="my-1 flex items-center justify-center">
                        <RacerKartSprite
                          racer={racer}
                          moving={isSelected}
                          className="w-24 sm:w-28 h-auto"
                        />
                      </div>

                      <div className="w-full text-center">
                        <p className="font-display text-sm font-bold leading-tight truncate">
                          {racer.name}
                        </p>
                        <p
                          className={`text-[11px] font-bold truncate ${
                            isSelected ? 'text-[#D6C7F0]' : 'text-[#6A5A88]'
                          }`}
                        >
                          {racer.kartName}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Pilot Bio Strip */}
            <div className="rounded-xl bg-[#F8F3EC] border border-[#E5D5C3] px-3.5 py-2.5 flex items-center gap-3">
              <RacerAvatar racerId={activeRacer.id} className="w-11 h-11 shrink-0" />
              <div className="min-w-0">
                <p className="font-display text-sm sm:text-base font-bold text-[#1E1433] truncate">
                  {activeRacer.name} · #{activeRacer.number} · {activeRacer.kartName}
                </p>
                <p className="text-xs sm:text-sm font-bold text-[#4B3F66] truncate">
                  “{activeRacer.catchphrase}”
                </p>
              </div>
            </div>
          </section>
        </main>

        {/* Bottom Launch Bar */}
        <footer className="bg-[#1E1433] text-white rounded-2xl border-2 border-[#3C2863] px-4 sm:px-5 py-3.5 shadow-lg flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3.5">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1 min-w-0">
            {/* Unit Filter Select */}
            <label className="flex flex-col gap-1 min-w-[200px] sm:max-w-[260px] flex-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C7B7E8]">
                Unidade Temática (BNCC)
              </span>
              <select
                value={unitFilter}
                onChange={(e) => onSelectUnit(e.target.value as UnitFilter)}
                className="h-11 rounded-xl bg-[#2E1F4D] border-2 border-[#4C357A] text-white text-sm font-extrabold px-3 focus-visible:outline-4 focus-visible:outline-[#F59E0B] cursor-pointer"
              >
                <option value="Todas">Todas as unidades (misto)</option>
                {MATH_UNITS.map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </label>

            {/* Race Mode Segmented Toggle */}
            <div className="flex flex-col gap-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#C7B7E8]">
                Duração da Corrida
              </span>
              <div
                className="inline-flex rounded-xl bg-[#2E1F4D] p-1 border-2 border-[#4C357A]"
                role="radiogroup"
                aria-label="Duração da corrida"
              >
                {(['rapida', 'gp'] as RaceMode[]).map((modeKey) => {
                  const cfg = RACE_MODE_CONFIG[modeKey];
                  const active = raceMode === modeKey;
                  return (
                    <button
                      key={modeKey}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onSelectMode(modeKey)}
                      className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-extrabold transition-colors cursor-pointer whitespace-nowrap min-h-[34px] focus-visible:outline-4 focus-visible:outline-[#F59E0B] ${
                        active
                          ? 'bg-[#F59E0B] text-[#1E1433]'
                          : 'text-[#DDD2F2] hover:text-white'
                      }`}
                    >
                      {cfg.label} · {cfg.questions}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dominant Launch CTA */}
          <button
            type="button"
            onClick={onStartRace}
            className="min-h-[54px] px-7 py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] active:translate-y-0.5 text-white font-display text-lg sm:text-xl font-bold shadow-md border-b-4 border-[#047857] inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <Flag className="w-5 h-5" aria-hidden="true" />
            Largar na Pista!
          </button>
        </footer>
      </div>
    </div>
  );
};
