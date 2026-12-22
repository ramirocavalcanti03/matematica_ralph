export type GradeLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type MathUnit =
  | 'Números'
  | 'Álgebra'
  | 'Geometria'
  | 'Grandezas e medidas'
  | 'Probabilidade e estatística';

export type UnitFilter = 'Todas' | MathUnit;

export type RaceMode = 'rapida' | 'gp';

export type GameScreen = 'TITLE' | 'PLAYING';

export type RacerId =
  | 'vanellope'
  | 'ralph'
  | 'felix'
  | 'calhoun'
  | 'taffyta'
  | 'reidoce';

export interface RacerProfile {
  id: RacerId;
  name: string;
  kartName: string;
  number: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  helmetColor: string;
  catchphrase: string;
}

export interface GradeInfo {
  grade: GradeLevel;
  label: string;
  shortLabel: string;
  segment: 'Anos Iniciais' | 'Anos Finais';
  ageRange: string;
  trackName: string;
  accentColor: string;
  topicsSummary: string;
}

export type QuestionVisual =
  | {
      kind: 'shape';
      shape:
        | 'circle'
        | 'square'
        | 'rectangle'
        | 'triangle'
        | 'trapezoid'
        | 'hexagon'
        | 'rightTriangle'
        | 'cube';
      labels?: string[];
      caption?: string;
    }
  | {
      kind: 'clock';
      hours: number;
      minutes: number;
      caption?: string;
    }
  | {
      kind: 'fraction';
      numerator: number;
      denominator: number;
      caption?: string;
    }
  | {
      kind: 'bars';
      title: string;
      bars: Array<{ label: string; value: number; color?: string }>;
    }
  | {
      kind: 'angle';
      degrees: number;
      showDegrees?: boolean;
      caption?: string;
    };

export interface RaceQuestion {
  id: string;
  grade: GradeLevel;
  unit: MathUnit;
  bnccCode: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
  visual?: QuestionVisual;
}

export interface AnswerLogItem {
  question: RaceQuestion;
  selectedIndex: number;
  isCorrect: boolean;
}

export interface RaceOutcome {
  grade: GradeLevel;
  racerId: RacerId;
  unitFilter: UnitFilter;
  mode: RaceMode;
  placement: 1 | 2 | 3 | 4;
  correctCount: number;
  totalQuestions: number;
  bestStreak: number;
  score: number;
  stars: 1 | 2 | 3;
  elapsedSeconds: number;
  answers: AnswerLogItem[];
}

export interface GradeRecord {
  completed: boolean;
  bestStars: 1 | 2 | 3;
  bestScore: number;
  bestPlacement: 1 | 2 | 3 | 4;
  racesWon: number;
}

export type SavedRaceRecords = Partial<Record<GradeLevel, GradeRecord>>;

export const MATH_UNITS: MathUnit[] = [
  'Números',
  'Álgebra',
  'Geometria',
  'Grandezas e medidas',
  'Probabilidade e estatística',
];

export const GRADES: GradeLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export const RACE_MODE_CONFIG: Record<
  RaceMode,
  { label: string; questions: number; subtitle: string }
> = {
  rapida: { label: 'Corrida Rápida', questions: 8, subtitle: '8 desafios' },
  gp: { label: 'Grande Prêmio', questions: 12, subtitle: '12 desafios' },
};

export const RACERS: RacerProfile[] = [
  {
    id: 'vanellope',
    name: 'Vanellope',
    kartName: 'Bólido de Menta',
    number: '07',
    primaryColor: '#10B981',
    secondaryColor: '#F43F5E',
    accentColor: '#A7F3D0',
    helmetColor: '#EC4899',
    catchphrase: 'Bug turbo ativado na pista!',
  },
  {
    id: 'ralph',
    name: 'Ralph',
    kartName: 'Demolidor Turbo',
    number: '82',
    primaryColor: '#EA580C',
    secondaryColor: '#7C2D12',
    accentColor: '#FDBA74',
    helmetColor: '#DC2626',
    catchphrase: 'Vou detonar esse recorde!',
  },
  {
    id: 'felix',
    name: 'Félix',
    kartName: 'Martelo Dourado',
    number: '10',
    primaryColor: '#2563EB',
    secondaryColor: '#F59E0B',
    accentColor: '#93C5FD',
    helmetColor: '#1D4ED8',
    catchphrase: 'Cálculo preciso e direção firme!',
  },
  {
    id: 'calhoun',
    name: 'Calhoun',
    kartName: 'Interceptor Neon',
    number: '99',
    primaryColor: '#4F46E5',
    secondaryColor: '#06B6D4',
    accentColor: '#C7D2FE',
    helmetColor: '#312E81',
    catchphrase: 'Foco total na linha de chegada!',
  },
  {
    id: 'taffyta',
    name: 'Taffyta',
    kartName: 'Morango Veloz',
    number: '24',
    primaryColor: '#DB2777',
    secondaryColor: '#FBBF24',
    accentColor: '#FBCFE8',
    helmetColor: '#BE185D',
    catchphrase: 'Ninguém me alcança nas curvas!',
  },
  {
    id: 'reidoce',
    name: 'Rei Doce',
    kartName: 'Coroa Real V8',
    number: '01',
    primaryColor: '#D97706',
    secondaryColor: '#7E22CE',
    accentColor: '#FDE68A',
    helmetColor: '#9333EA',
    catchphrase: 'A taça real já tem dono!',
  },
];

export function getRacerById(id: RacerId): RacerProfile {
  return RACERS.find((r) => r.id === id) ?? RACERS[0];
}

export const GRADE_META: Record<GradeLevel, GradeInfo> = {
  1: {
    grade: 1,
    label: '1º Ano',
    shortLabel: '1º',
    segment: 'Anos Iniciais',
    ageRange: '6–7 anos',
    trackName: 'Circuito Bala de Goma',
    accentColor: '#EC4899',
    topicsSummary:
      'Contagem até 100, adição e subtração simples, sequências, formas planas e espaciais, dias da semana, Real e gráficos.',
  },
  2: {
    grade: 2,
    label: '2º Ano',
    shortLabel: '2º',
    segment: 'Anos Iniciais',
    ageRange: '7–8 anos',
    trackName: 'Pista do Dobro e Triplo',
    accentColor: '#F97316',
    topicsSummary:
      'Valor posicional até 1000, multiplicação por 2 a 5, dobro e metade, padrões numéricos, relógio digital, metros e litros.',
  },
  3: {
    grade: 3,
    label: '3º Ano',
    shortLabel: '3º',
    segment: 'Anos Iniciais',
    ageRange: '8–9 anos',
    trackName: 'Autódromo da Tabuada',
    accentColor: '#EAB308',
    topicsSummary:
      'Milhar, multiplicação e divisão até 10, igualdades, polígonos e sólidos, relógio analógico, troco e gráficos de barras.',
  },
  4: {
    grade: 4,
    label: '4º Ano',
    shortLabel: '4º',
    segment: 'Anos Iniciais',
    ageRange: '9–10 anos',
    trackName: 'Reta das Frações',
    accentColor: '#22C55E',
    topicsSummary:
      'Dezenas de milhar, frações unitárias, decimais no Real, múltiplos, ângulos retos, perímetro, área e temperatura (°C).',
  },
  5: {
    grade: 5,
    label: '5º Ano',
    shortLabel: '5º',
    segment: 'Anos Iniciais',
    ageRange: '10–11 anos',
    trackName: 'Circuito Porcentagem',
    accentColor: '#14B8A6',
    topicsSummary:
      'Frações equivalentes, porcentagens (10% a 100%), decimais, proporcionalidade, plano cartesiano, volume e probabilidade.',
  },
  6: {
    grade: 6,
    label: '6º Ano',
    shortLabel: '6º',
    segment: 'Anos Finais',
    ageRange: '11–12 anos',
    trackName: 'Pista dos Números Primos',
    accentColor: '#0EA5E9',
    topicsSummary:
      'Primos e divisibilidade, potências, frações e decimais, ângulos, classificação de triângulos, áreas e probabilidade.',
  },
  7: {
    grade: 7,
    label: '7º Ano',
    shortLabel: '7º',
    segment: 'Anos Finais',
    ageRange: '12–13 anos',
    trackName: 'Velódromo das Equações',
    accentColor: '#3B82F6',
    topicsSummary:
      'Números negativos, MMC e MDC, equações do 1º grau, proporcionalidade, ângulos em triângulos, π, média e amplitude.',
  },
  8: {
    grade: 8,
    label: '8º Ano',
    shortLabel: '8º',
    segment: 'Anos Finais',
    ageRange: '13–14 anos',
    trackName: 'Circuito Notação Turbo',
    accentColor: '#8B5CF6',
    topicsSummary:
      'Notação científica, raízes e potências, sistemas lineares, ax² = b, área do círculo, litros e dm³, moda e mediana.',
  },
  9: {
    grade: 9,
    label: '9º Ano',
    shortLabel: '9º',
    segment: 'Anos Finais',
    ageRange: '14–15 anos',
    trackName: 'GP Pitágoras & Funções',
    accentColor: '#D946EF',
    topicsSummary:
      'Irracionais, funções, equações do 2º grau, Pitágoras e Tales, velocidade média, bytes/KB, cilindros e eventos independentes.',
  },
};

export function calculateRaceResult(
  correctCount: number,
  totalQuestions: number,
  bestStreak: number,
  placement: 1 | 2 | 3 | 4
): { stars: 1 | 2 | 3; score: number } {
  const accuracy = totalQuestions > 0 ? correctCount / totalQuestions : 0;
  let stars: 1 | 2 | 3 = 1;
  if (accuracy >= 0.85 && placement === 1) {
    stars = 3;
  } else if (accuracy >= 0.65 || placement <= 2) {
    stars = 2;
  }

  const placementBonus =
    placement === 1 ? 300 : placement === 2 ? 200 : placement === 3 ? 120 : 60;
  const score = Math.max(
    100,
    correctCount * 150 + bestStreak * 45 + placementBonus
  );

  return { stars, score };
}
