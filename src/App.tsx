import React, { useCallback, useEffect, useState } from 'react';
import {
  GRADE_META,
  GameScreen,
  GradeLevel,
  RACE_MODE_CONFIG,
  RaceMode,
  RaceOutcome,
  RacerId,
  SavedRaceRecords,
  UnitFilter,
} from './game/types';
import { soundEngine } from './game/sound';
import { TitleScreen } from './components/TitleScreen';
import { RaceHudTelemetry, RaceStage } from './components/RaceStage';
import { VictoryModal } from './components/VictoryModal';
import { Home, Music, Volume2, VolumeX } from 'lucide-react';

const STORAGE_KEY = 'corrida_matematica_bncc_v1';

function loadRecords(): SavedRaceRecords {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as SavedRaceRecords;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveRecords(records: SavedRaceRecords) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // Ignore storage errors in restricted environments
  }
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(1);
  const [selectedRacer, setSelectedRacer] = useState<RacerId>('vanellope');
  const [unitFilter, setUnitFilter] = useState<UnitFilter>('Todas');
  const [raceMode, setRaceMode] = useState<RaceMode>('rapida');
  const [runKey, setRunKey] = useState(1);
  const [records, setRecords] = useState<SavedRaceRecords>(() => loadRecords());
  const [outcome, setOutcome] = useState<RaceOutcome | null>(null);
  const [hudTelemetry, setHudTelemetry] = useState<RaceHudTelemetry>({
    placement: 1,
    currentQuestion: 1,
    totalQuestions: RACE_MODE_CONFIG.rapida.questions,
    streak: 0,
  });

  const [muted, setMuted] = useState(false);
  const [musicOn, setMusicOn] = useState(true);

  useEffect(() => {
    return () => {
      soundEngine.stopMusic();
    };
  }, []);

  const handleSelectGrade = useCallback((grade: GradeLevel) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setSelectedGrade(grade);
  }, []);

  const handleSelectRacer = useCallback((racerId: RacerId) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setSelectedRacer(racerId);
  }, []);

  const handleSelectUnit = useCallback((unit: UnitFilter) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setUnitFilter(unit);
  }, []);

  const handleSelectMode = useCallback((mode: RaceMode) => {
    soundEngine.unlock();
    soundEngine.playClick();
    setRaceMode(mode);
  }, []);

  const handleStartRace = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playStartJingle();
    if (musicOn && !muted) {
      soundEngine.startMusic();
    }
    setOutcome(null);
    setHudTelemetry({
      placement: 1,
      currentQuestion: 1,
      totalQuestions: RACE_MODE_CONFIG[raceMode].questions,
      streak: 0,
    });
    setRunKey((k) => k + 1);
    setScreen('PLAYING');
  }, [musicOn, muted, raceMode]);

  const handleRaceComplete = useCallback((result: RaceOutcome) => {
    setRecords((prev) => {
      const existing = prev[result.grade];
      const next: SavedRaceRecords = {
        ...prev,
        [result.grade]: {
          completed: true,
          bestStars: existing
            ? (Math.max(existing.bestStars, result.stars) as 1 | 2 | 3)
            : result.stars,
          bestScore: existing
            ? Math.max(existing.bestScore, result.score)
            : result.score,
          bestPlacement: existing
            ? (Math.min(existing.bestPlacement, result.placement) as
                | 1
                | 2
                | 3
                | 4)
            : result.placement,
          racesWon: (existing?.racesWon ?? 0) + (result.placement === 1 ? 1 : 0),
        },
      };
      saveRecords(next);
      return next;
    });

    soundEngine.playFinishFanfare(result.placement);
    setOutcome(result);
  }, []);

  const handleReplay = useCallback(() => {
    soundEngine.unlock();
    soundEngine.playStartJingle();
    setOutcome(null);
    setHudTelemetry({
      placement: 1,
      currentQuestion: 1,
      totalQuestions: RACE_MODE_CONFIG[raceMode].questions,
      streak: 0,
    });
    setRunKey((k) => k + 1);
  }, [raceMode]);

  const handleGoHome = useCallback(() => {
    soundEngine.playClick();
    setOutcome(null);
    setScreen('TITLE');
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const toggleMusic = useCallback(() => {
    setMusicOn((prev) => {
      const next = !prev;
      soundEngine.setMusicEnabled(next);
      return next;
    });
  }, []);

  if (screen === 'TITLE') {
    return (
      <TitleScreen
        selectedGrade={selectedGrade}
        selectedRacer={selectedRacer}
        unitFilter={unitFilter}
        raceMode={raceMode}
        records={records}
        onSelectGrade={handleSelectGrade}
        onSelectRacer={handleSelectRacer}
        onSelectUnit={handleSelectUnit}
        onSelectMode={handleSelectMode}
        onStartRace={handleStartRace}
      />
    );
  }

  const gradeInfo = GRADE_META[selectedGrade];

  return (
    <div className="h-dvh w-screen overflow-hidden flex flex-col bg-[#FFF8F0] text-[#1F1635]">
      {/* Top Single-Row Racing HUD */}
      <header className="shrink-0 bg-[#1E1433] text-white border-b-4 border-[#F59E0B] px-3 sm:px-6 py-2 flex items-center justify-between gap-2 sm:gap-4 shadow-md z-20">
        {/* Zone 1: Back to Garage + Track Identity */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={handleGoHome}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-3 py-1.5 rounded-xl bg-[#342258] hover:bg-[#462F73] text-amber-300 font-extrabold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-amber-300"
            aria-label="Voltar para a garagem"
          >
            <Home className="w-4 h-4 shrink-0" />
            <span>Garagem</span>
          </button>

          <span className="hidden md:inline text-sm font-extrabold text-purple-100 whitespace-nowrap truncate">
            {gradeInfo.label} · {gradeInfo.trackName}
          </span>
        </div>

        {/* Zone 2: Live Unboxed Race Telemetry */}
        <div className="flex items-center justify-center text-xs sm:text-sm md:text-base font-extrabold text-white tabular-nums whitespace-nowrap">
          <span className="text-amber-300">{hudTelemetry.placement}º Lugar</span>
          <span className="mx-1.5 sm:mx-2 text-purple-400" aria-hidden="true">
            ·
          </span>
          <span>
            Desafio {hudTelemetry.currentQuestion}/{hudTelemetry.totalQuestions}
          </span>
          <span className="mx-1.5 sm:mx-2 text-purple-400" aria-hidden="true">
            ·
          </span>
          <span className="text-emerald-300">Combo {hudTelemetry.streak}x</span>
        </div>

        {/* Zone 3: Audio Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={musicOn ? 'Desligar música de fundo' : 'Ligar música de fundo'}
            aria-pressed={musicOn}
            className={`inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl border-2 transition-colors cursor-pointer focus-visible:outline-4 focus-visible:outline-amber-300 ${
              musicOn && !muted
                ? 'bg-[#342258] border-[#6D4CA8] text-amber-300 hover:bg-[#462F73]'
                : 'bg-[#261940] border-[#3F2A66] text-purple-300/60 hover:bg-[#342258]'
            }`}
          >
            <Music className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Ativar sons do jogo' : 'Silenciar sons do jogo'}
            aria-pressed={!muted}
            className={`inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-xl border-2 transition-colors cursor-pointer focus-visible:outline-4 focus-visible:outline-amber-300 ${
              !muted
                ? 'bg-[#342258] border-[#6D4CA8] text-emerald-300 hover:bg-[#462F73]'
                : 'bg-[#451A2B] border-[#9F1239] text-rose-300 hover:bg-[#5E2138]'
            }`}
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Main Race Track + Math Cockpit */}
      <main className="flex-1 min-h-0 flex flex-col">
        <RaceStage
          key={runKey}
          grade={selectedGrade}
          racerId={selectedRacer}
          unitFilter={unitFilter}
          mode={raceMode}
          onTelemetryChange={setHudTelemetry}
          onComplete={handleRaceComplete}
        />
      </main>

      {/* Podium & Review Modal */}
      {outcome && (
        <VictoryModal
          outcome={outcome}
          onReplay={handleReplay}
          onBackToLobby={handleGoHome}
        />
      )}
    </div>
  );
}
