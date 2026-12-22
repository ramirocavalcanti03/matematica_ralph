import {
  GradeLevel,
  MATH_UNITS,
  MathUnit,
  QuestionVisual,
  RaceQuestion,
  UnitFilter,
} from './types';

interface RawQuestion {
  unit: MathUnit;
  bnccCode: string;
  prompt: string;
  correct: string;
  distractors: [string, string, string];
  explanation: string;
  visual?: QuestionVisual;
}

type QuestionGenerator = () => RawQuestion;

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function uniqueNumDistractors(
  correct: number,
  offsets: number[],
  format: (n: number) => string = (n) => String(n),
  allowNegative = false
): [string, string, string] {
  const correctStr = format(correct);
  const picked: string[] = [];
  const candidates = shuffle(offsets);
  for (const delta of candidates) {
    const val = correct + delta;
    if (!allowNegative && val < 0) continue;
    const str = format(val);
    if (str !== correctStr && !picked.includes(str)) {
      picked.push(str);
      if (picked.length === 3) break;
    }
  }
  let step = 1;
  while (picked.length < 3) {
    const str = format(correct + step);
    if (str !== correctStr && !picked.includes(str)) {
      picked.push(str);
    }
    step++;
  }
  return [picked[0], picked[1], picked[2]];
}

function formatBR(num: number, decimals = 2): string {
  return num.toFixed(decimals).replace('.', ',');
}

function finalizeQuestion(
  raw: RawQuestion,
  grade: GradeLevel,
  index: number
): RaceQuestion {
  const uniqueOpts = [raw.correct, ...raw.distractors];
  const shuffled = shuffle(uniqueOpts);
  const correctIndex = shuffled.indexOf(raw.correct);
  return {
    id: `g${grade}-q${index}-${Math.random().toString(36).slice(2, 7)}`,
    grade,
    unit: raw.unit,
    bnccCode: raw.bnccCode,
    prompt: raw.prompt,
    options: [shuffled[0], shuffled[1], shuffled[2], shuffled[3]],
    correctIndex,
    explanation: raw.explanation,
    visual: raw.visual,
  };
}

// ============================================================================
// 1º ANO (EF01MA01 – EF01MA22)
// ============================================================================
const GRADE_1: QuestionGenerator[] = [
  () => {
    const a = randInt(4, 11);
    const b = randInt(3, 8);
    const ans = a + b;
    return {
      unit: 'Números',
      bnccCode: 'EF01MA06',
      prompt: `Na oficina da pista, há ${a} rodas novas e chegaram mais ${b}. Quantas rodas há ao todo?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-2, -1, 1, 2, 3]),
      explanation: `Juntando ${a} + ${b}, temos ${ans} rodas.`,
    };
  },
  () => {
    const total = randInt(12, 19);
    const spent = randInt(4, 8);
    const ans = total - spent;
    return {
      unit: 'Números',
      bnccCode: 'EF01MA08',
      prompt: `Um piloto tinha ${total} moedas de chocolate e usou ${spent} para abastecer. Quantas sobraram?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-2, -1, 1, 2, 3]),
      explanation: `Retirando ${spent} de ${total}, restam ${ans} moedas (${total} − ${spent} = ${ans}).`,
    };
  },
  () => {
    const tens = randInt(2, 7);
    const ones = randInt(1, 9);
    const num = tens * 10 + ones;
    return {
      unit: 'Números',
      bnccCode: 'EF01MA07',
      prompt: `Qual número é formado por ${tens} dezenas e ${ones} unidades?`,
      correct: String(num),
      distractors: [
        String(ones * 10 + tens),
        String(tens + ones),
        String((tens + 1) * 10 + ones),
      ],
      explanation: `${tens} dezenas valem ${tens * 10}; somando ${ones} unidades, formamos ${num}.`,
    };
  },
  () => {
    const a = randInt(21, 45);
    const b = randInt(52, 89);
    const c = randInt(12, 20);
    const d = randInt(46, 51);
    return {
      unit: 'Números',
      bnccCode: 'EF01MA05',
      prompt: `Os carrinhos têm os números ${a}, ${b}, ${c} e ${d}. Qual é o MAIOR número?`,
      correct: String(b),
      distractors: [String(a), String(c), String(d)],
      explanation: `${b} tem mais dezenas que os outros números, por isso é o maior.`,
    };
  },
  () => ({
    unit: 'Números',
    bnccCode: 'EF01MA01',
    prompt:
      'Em qual situação o número serve apenas como CÓDIGO de identificação, e não para contar?',
    correct: 'O número da placa do carro',
    distractors: [
      'A quantidade de voltas da corrida',
      'O número de balas em um pote',
      'A quantidade de pneus no carrinho',
    ],
    explanation:
      'Placas, telefones e CEPs usam números como códigos para identificar algo.',
  }),
  () => {
    const start = randInt(2, 10) * 2;
    const missing = start + 6;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF01MA10',
      prompt: `A pista cresce de 2 em 2: ${start}, ${start + 2}, ${start + 4}, ___, ${start + 8}. Qual número falta?`,
      correct: String(missing),
      distractors: uniqueNumDistractors(missing, [-1, 1, 2, -2]),
      explanation: `Seguindo a regra de somar 2, depois de ${start + 4} vem ${missing}.`,
    };
  },
  () => {
    const start = randInt(12, 20);
    const missing = start - 3;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF01MA10',
      prompt: `Na contagem regressiva de 1 em 1: ${start}, ${start - 1}, ${start - 2}, ___, ${start - 4}. Qual número completa a sequência?`,
      correct: String(missing),
      distractors: uniqueNumDistractors(missing, [-2, -1, 1, 2]),
      explanation: `Tirando 1 a cada passo, depois de ${start - 2} vem ${missing}.`,
    };
  },
  () => ({
    unit: 'Álgebra',
    bnccCode: 'EF01MA09',
    prompt:
      'Na sequência de bandeiras: Vermelha, Azul, Vermelha, Azul, Vermelha... Qual é a próxima bandeira?',
    correct: 'Azul',
    distractors: ['Vermelha', 'Verde', 'Amarela'],
    explanation:
      'O padrão alterna sempre Vermelha e Azul. Depois de Vermelha vem Azul.',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF01MA14',
    prompt: 'Qual é o nome desta figura geométrica plana com 3 lados?',
    correct: 'Triângulo',
    distractors: ['Quadrado', 'Círculo', 'Retângulo'],
    explanation: 'O triângulo é a figura plana que possui exatamente 3 lados.',
    visual: { kind: 'shape', shape: 'triangle' },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF01MA14',
    prompt: 'Qual é o nome desta figura plana com 4 lados iguais?',
    correct: 'Quadrado',
    distractors: ['Triângulo', 'Círculo', 'Trapézio'],
    explanation: 'O quadrado tem 4 lados com a mesma medida e 4 cantos retos.',
    visual: { kind: 'shape', shape: 'square' },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF01MA13',
    prompt: 'Um cone de sinalização na pista lembra qual figura geométrica espacial?',
    correct: 'Cone',
    distractors: ['Esfera', 'Cubo', 'Cilindro'],
    explanation: 'O cone tem base circular e termina em uma ponta, como o cone de trânsito.',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF01MA13',
    prompt: 'Uma bola de futebol tem o formato parecido com qual sólido geométrico?',
    correct: 'Esfera',
    distractors: ['Bloco retangular', 'Cone', 'Pirâmide'],
    explanation: 'Objetos completamente redondos como bolas têm formato de esfera.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF01MA17',
    prompt: 'Quantos dias tem uma semana completa?',
    correct: '7 dias',
    distractors: ['5 dias', '6 dias', '10 dias'],
    explanation:
      'A semana tem 7 dias: domingo, segunda, terça, quarta, quinta, sexta e sábado.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF01MA17',
    prompt: 'Se hoje é quarta-feira, que dia da semana será amanhã?',
    correct: 'Quinta-feira',
    distractors: ['Terça-feira', 'Sexta-feira', 'Segunda-feira'],
    explanation: 'Na ordem dos dias da semana, depois de quarta-feira vem quinta-feira.',
  }),
  () => {
    const a = pick([2, 5, 10]);
    const b = pick([2, 5]);
    const total = a + b;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF01MA19',
      prompt: `Você ganhou uma nota de R$ ${a} e outra nota de R$ ${b}. Quantos reais você tem?`,
      correct: `R$ ${total}`,
      distractors: uniqueNumDistractors(total, [-2, -1, 1, 2, 5], (n) => `R$ ${n}`),
      explanation: `Somando R$ ${a} + R$ ${b}, você tem R$ ${total}.`,
    };
  },
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF01MA15',
    prompt: 'Entre um caminhão de corrida e uma bicicleta infantil, qual é o mais pesado?',
    correct: 'O caminhão de corrida',
    distractors: [
      'A bicicleta infantil',
      'Os dois têm a mesma massa',
      'Não dá para comparar',
    ],
    explanation: 'O caminhão possui massa muito maior que a bicicleta infantil.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF01MA20',
    prompt:
      'Se colocarmos apenas balas de morango em um saquinho, sortear uma bala de morango é algo que:',
    correct: 'Acontecerá com certeza',
    distractors: [
      'É impossível acontecer',
      'Talvez aconteça',
      'Nunca pode acontecer',
    ],
    explanation:
      'Como todas as balas são de morango, o evento acontecerá com certeza.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF01MA21',
    prompt: 'Observe o gráfico de sabores preferidos da turma. Qual sabor recebeu MAIS votos?',
    correct: 'Morango',
    distractors: ['Limão', 'Uva', 'Laranja'],
    explanation: 'A coluna mais alta é a de Morango, com 9 votos.',
    visual: {
      kind: 'bars',
      title: 'Votos por sabor',
      bars: [
        { label: 'Limão', value: 4, color: '#22C55E' },
        { label: 'Morango', value: 9, color: '#EC4899' },
        { label: 'Uva', value: 6, color: '#8B5CF6' },
        { label: 'Laranja', value: 5, color: '#F97316' },
      ],
    },
  }),
];

// ============================================================================
// 2º ANO (EF02MA01 – EF02MA23)
// ============================================================================
const GRADE_2: QuestionGenerator[] = [
  () => {
    const h = randInt(2, 6);
    const t = randInt(1, 8);
    const o = randInt(1, 9);
    const val = h * 100 + t * 10 + o;
    return {
      unit: 'Números',
      bnccCode: 'EF02MA04',
      prompt: `Qual número corresponde à decomposição ${h * 100} + ${t * 10} + ${o}?`,
      correct: String(val),
      distractors: [
        String(h * 100 + o * 10 + t),
        String((h + 1) * 100 + t * 10 + o),
        String(h * 10 + t + o),
      ],
      explanation: `${h} centenas (${h * 100}) + ${t} dezenas (${t * 10}) + ${o} unidades = ${val}.`,
    };
  },
  () => {
    const a = randInt(24, 58);
    const b = randInt(15, 34);
    const ans = a + b;
    return {
      unit: 'Números',
      bnccCode: 'EF02MA06',
      prompt: `Um piloto marcou ${a} pontos na primeira corrida e ${b} na segunda. Qual foi o total?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-10, -2, 2, 10, 1]),
      explanation: `Somando ${a} + ${b}, obtemos ${ans} pontos.`,
    };
  },
  () => {
    const mult = pick([2, 3, 4, 5]);
    const qty = randInt(3, 7);
    const ans = mult * qty;
    return {
      unit: 'Números',
      bnccCode: 'EF02MA07',
      prompt: `Cada carrinho tem ${mult} adesivos. Quantos adesivos há em ${qty} carrinhos iguais?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-mult, mult, -2, 2, 1]),
      explanation: `Multiplicando ${qty} × ${mult} (parcelas iguais), encontramos ${ans} adesivos.`,
    };
  },
  () => {
    const base = randInt(6, 15);
    const ans = base * 2;
    return {
      unit: 'Números',
      bnccCode: 'EF02MA08',
      prompt: `Qual é o DOBRO de ${base}?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-2, 2, base, -base + 1]),
      explanation: `O dobro de ${base} é ${base} + ${base} = ${ans}.`,
    };
  },
  () => {
    const half = randInt(4, 14);
    const num = half * 2;
    return {
      unit: 'Números',
      bnccCode: 'EF02MA08',
      prompt: `Qual é a METADE de ${num} troféus?`,
      correct: String(half),
      distractors: uniqueNumDistractors(half, [-2, -1, 1, 2, 3]),
      explanation: `Dividindo ${num} em duas partes iguais, cada metade vale ${half}.`,
    };
  },
  () => {
    const base = randInt(4, 10);
    const ans = base * 3;
    return {
      unit: 'Números',
      bnccCode: 'EF02MA08',
      prompt: `Qual é o TRIPLO de ${base}?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-base, base, -3, 3]),
      explanation: `O triplo de ${base} é 3 × ${base} = ${ans}.`,
    };
  },
  () => {
    const start = randInt(10, 30);
    const step = pick([5, 10]);
    const ans = start + step * 3;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF02MA11',
      prompt: `Descubra o número ausente na sequência: ${start}, ${start + step}, ${start + step * 2}, ___, ${start + step * 4}.`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-step, step, -2, 2]),
      explanation: `A sequência aumenta de ${step} em ${step}: ${start + step * 2} + ${step} = ${ans}.`,
    };
  },
  () => {
    const start = randInt(50, 80);
    const step = 5;
    const ans = start - step * 2;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF02MA09',
      prompt: `A sequência decrescente diminui de 5 em 5: ${start}, ${start - 5}, ___, ${start - 15}. Qual número falta?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-5, 5, -1, 2]),
      explanation: `Subtraindo 5 de ${start - 5}, chegamos a ${ans}.`,
    };
  },
  () => ({
    unit: 'Álgebra',
    bnccCode: 'EF02MA10',
    prompt:
      'Qual é a regra de formação da sequência numérica: 12, 15, 18, 21, 24?',
    correct: 'Somar 3 ao número anterior',
    distractors: [
      'Somar 2 ao número anterior',
      'Subtrair 3 do número anterior',
      'Somar 5 ao número anterior',
    ],
    explanation: 'Cada termo aumenta 3 unidades em relação ao anterior (12 + 3 = 15, 15 + 3 = 18...).',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF02MA14',
    prompt: 'Qual figura geométrica espacial tem todas as 6 faces quadradas?',
    correct: 'Cubo',
    distractors: ['Cone', 'Esfera', 'Cilindro'],
    explanation: 'O cubo é um sólido com 6 faces idênticas em formato de quadrado.',
    visual: { kind: 'shape', shape: 'cube' },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF02MA15',
    prompt: 'Qual figura plana possui 4 lados, com lados opostos de mesmo tamanho, mas não precisa ter todos os 4 lados iguais?',
    correct: 'Retângulo',
    distractors: ['Triângulo', 'Círculo', 'Pentágono'],
    explanation: 'O retângulo tem 4 lados e 4 cantos retos, com lados opostos iguais.',
    visual: { kind: 'shape', shape: 'rectangle', labels: ['8', '4'] },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF02MA14',
    prompt: 'Uma lata de refrigerante ou um tambor de óleo lembram qual sólido geométrico?',
    correct: 'Cilindro',
    distractors: ['Pirâmide', 'Cubo', 'Esfera'],
    explanation: 'O cilindro tem duas bases circulares e uma superfície arredondada.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF02MA16',
    prompt: 'Um metro (1 m) equivale a quantos centímetros (cm)?',
    correct: '100 cm',
    distractors: ['10 cm', '50 cm', '1 000 cm'],
    explanation: 'Cada 1 metro corresponde exatamente a 100 centímetros.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF02MA17',
    prompt: 'Qual unidade de medida usamos para medir a capacidade de água em uma garrafa?',
    correct: 'Litro ou mililitro',
    distractors: ['Metro ou centímetro', 'Quilograma ou grama', 'Hora ou minuto'],
    explanation: 'Capacidade de líquidos é medida em litros (L) ou mililitros (mL).',
  }),
  () => {
    const startH = randInt(8, 15);
    const dur = randInt(2, 4);
    const endH = startH + dur;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF02MA19',
      prompt: `Um treino começou às ${String(startH).padStart(2, '0')}:00 e terminou às ${String(endH).padStart(2, '0')}:00 no relógio digital. Quanto tempo durou?`,
      correct: `${dur} horas`,
      distractors: uniqueNumDistractors(dur, [-1, 1, 2, 3], (n) => `${n} horas`),
      explanation: `De ${startH}:00 até ${endH}:00 passaram-se ${endH} − ${startH} = ${dur} horas.`,
    };
  },
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF02MA20',
    prompt: 'Quantas cédulas de R$ 5 são necessárias para formar exatamente R$ 20?',
    correct: '4 cédulas',
    distractors: ['2 cédulas', '5 cédulas', '10 cédulas'],
    explanation: '5 + 5 + 5 + 5 = 20, portanto 4 cédulas de R$ 5 formam R$ 20.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF02MA21',
    prompt:
      'Em uma caixa há 9 carrinhos vermelhos e apenas 1 carrinho verde. Sortear o carrinho verde de olhos fechados é:',
    correct: 'Pouco provável',
    distractors: ['Impossível', 'Com certeza', 'Muito provável'],
    explanation: 'Como existe apenas 1 verde entre 10 carrinhos, é possível, porém pouco provável.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF02MA22',
    prompt: 'No gráfico de voltas completadas, quantas voltas a mais Félix fez do que Ralph?',
    correct: '3 voltas',
    distractors: ['2 voltas', '4 voltas', '5 voltas'],
    explanation: 'Félix fez 11 voltas e Ralph fez 8 voltas: 11 − 8 = 3 voltas a mais.',
    visual: {
      kind: 'bars',
      title: 'Voltas no treino',
      bars: [
        { label: 'Ralph', value: 8, color: '#EA580C' },
        { label: 'Félix', value: 11, color: '#2563EB' },
        { label: 'Taffyta', value: 9, color: '#DB2777' },
      ],
    },
  }),
];

// ============================================================================
// 3º ANO (EF03MA01 – EF03MA28)
// ============================================================================
const GRADE_3: QuestionGenerator[] = [
  () => {
    const m = randInt(1, 5);
    const c = randInt(2, 8);
    const d = randInt(1, 9);
    const u = randInt(1, 9);
    const n = m * 1000 + c * 100 + d * 10 + u;
    return {
      unit: 'Números',
      bnccCode: 'EF03MA02',
      prompt: `No número ${n}, qual é o valor posicional do algarismo ${c}?`,
      correct: String(c * 100),
      distractors: [String(c), String(c * 10), String(c * 1000)],
      explanation: `O algarismo ${c} ocupa a ordem das centenas, portanto vale ${c * 100}.`,
    };
  },
  () => {
    const a = pick([3, 4, 5, 10]);
    const b = randInt(4, 9);
    const ans = a * b;
    return {
      unit: 'Números',
      bnccCode: 'EF03MA07',
      prompt: `Um estacionamento da pista tem ${a} fileiras com ${b} karts em cada uma. Quantos karts há no total?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-a, a, -b, b, 2]),
      explanation: `Na organização retangular, ${a} × ${b} = ${ans} karts.`,
    };
  },
  () => {
    const divisor = pick([3, 4, 5, 6]);
    const quotient = randInt(4, 9);
    const total = divisor * quotient;
    return {
      unit: 'Números',
      bnccCode: 'EF03MA08',
      prompt: `Um mecânico dividiu igualmente ${total} pneus entre ${divisor} carrinhos. Quantos pneus cada um recebeu?`,
      correct: String(quotient),
      distractors: uniqueNumDistractors(quotient, [-2, -1, 1, 2, 3]),
      explanation: `Dividindo igualmente, ${total} ÷ ${divisor} = ${quotient} pneus por carrinho.`,
    };
  },
  () => {
    const q = randInt(4, 9);
    const total = q * 4;
    return {
      unit: 'Números',
      bnccCode: 'EF03MA09',
      prompt: `Qual é a QUARTA PARTE de ${total}?`,
      correct: String(q),
      distractors: uniqueNumDistractors(q, [-2, 2, q, -1]),
      explanation: `A quarta parte é obtida dividindo por 4: ${total} ÷ 4 = ${q}.`,
    };
  },
  () => {
    const a = randInt(120, 340);
    const b = randInt(115, 250);
    const ans = a + b;
    return {
      unit: 'Números',
      bnccCode: 'EF03MA05',
      prompt: `Calcule a distância total de duas etapas da corrida: ${a} m + ${b} m.`,
      correct: `${ans} m`,
      distractors: uniqueNumDistractors(ans, [-10, 10, -100, 20], (n) => `${n} m`),
      explanation: `Somando ${a} + ${b}, temos ${ans} metros.`,
    };
  },
  () => {
    const a = randInt(12, 25);
    const b = randInt(6, 14);
    const sum = a + b;
    const c = randInt(8, a - 2);
    const missing = sum - c;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF03MA11',
      prompt: `Complete a igualdade: ${a} + ${b} = ${c} + ___`,
      correct: String(missing),
      distractors: uniqueNumDistractors(missing, [-3, -1, 2, 4, -2]),
      explanation: `Como ${a} + ${b} = ${sum}, precisamos de ${c} + ${missing} = ${sum}.`,
    };
  },
  () => {
    const start = randInt(15, 35);
    const step = pick([6, 7, 8]);
    const ans = start + step * 3;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF03MA10',
      prompt: `Qual é o próximo número da sequência: ${start}, ${start + step}, ${start + step * 2}, ___?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-step, 2, -2, 4]),
      explanation: `A sequência soma ${step} a cada termo: ${start + step * 2} + ${step} = ${ans}.`,
    };
  },
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF03MA15',
    prompt: 'Quantos vértices e quantos lados possui um trapézio?',
    correct: '4 lados e 4 vértices',
    distractors: [
      '3 lados e 3 vértices',
      '5 lados e 5 vértices',
      '4 lados e 6 vértices',
    ],
    explanation: 'O trapézio é um quadrilátero, portanto tem 4 lados e 4 vértices.',
    visual: { kind: 'shape', shape: 'trapezoid' },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF03MA14',
    prompt: 'Qual sólido geométrico tem uma base quadrada e 4 faces laterais triangulares que se encontram em um vértice?',
    correct: 'Pirâmide de base quadrada',
    distractors: ['Cubo', 'Cilindro', 'Prisma triangular'],
    explanation: 'A pirâmide de base quadrada possui 1 face quadrada e 4 faces triangulares.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF03MA23',
    prompt: 'Que horas o relógio analógico está marcando?',
    correct: '3h30',
    distractors: ['6h15', '3h06', '4h30'],
    explanation: 'O ponteiro menor está entre 3 e 4 e o ponteiro maior aponta para o 6 (30 minutos): 3h30.',
    visual: { kind: 'clock', hours: 3, minutes: 30 },
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF03MA23',
    prompt: 'Quantos minutos existem em 2 horas completas?',
    correct: '120 minutos',
    distractors: ['60 minutos', '100 minutos', '180 minutos'],
    explanation: 'Como 1 hora tem 60 minutos, 2 horas têm 2 × 60 = 120 minutos.',
  }),
  () => {
    const price = randInt(14, 38);
    const paid = 50;
    const change = paid - price;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF03MA24',
      prompt: `Um capacete custa R$ ${price}. Se você pagar com uma nota de R$ ${paid}, qual será o troco?`,
      correct: `R$ ${change}`,
      distractors: uniqueNumDistractors(change, [-2, 2, -10, 10], (n) => `R$ ${n}`),
      explanation: `O troco é ${paid} − ${price} = R$ ${change}.`,
    };
  },
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF03MA20',
    prompt: 'Quantos gramas (g) correspondem a 1 quilograma (1 kg)?',
    correct: '1 000 g',
    distractors: ['100 g', '500 g', '10 g'],
    explanation: 'O prefixo "quilo" significa mil: 1 kg = 1 000 g.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF03MA18',
    prompt: 'Qual instrumento é o mais adequado para medir a duração de uma volta rápida na pista?',
    correct: 'Cronômetro',
    distractors: ['Balança', 'Régua', 'Termômetro'],
    explanation: 'O cronômetro mede intervalos de tempo com precisão.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF03MA25',
    prompt: 'Ao lançar um dado comum de 6 faces (1 a 6), quantos resultados diferentes podem sair?',
    correct: '6 resultados',
    distractors: ['4 resultados', '5 resultados', '12 resultados'],
    explanation: 'O espaço amostral de um dado comum tem 6 resultados possíveis: 1, 2, 3, 4, 5 e 6.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF03MA27',
    prompt: 'No gráfico de medalhas da equipe, qual é a SOMA das medalhas de Vanellope e Calhoun?',
    correct: '17 medalhas',
    distractors: ['14 medalhas', '15 medalhas', '19 medalhas'],
    explanation: 'Vanellope tem 10 medalhas e Calhoun tem 7: 10 + 7 = 17 medalhas.',
    visual: {
      kind: 'bars',
      title: 'Medalhas da temporada',
      bars: [
        { label: 'Vanellope', value: 10, color: '#10B981' },
        { label: 'Calhoun', value: 7, color: '#4F46E5' },
        { label: 'Rei Doce', value: 5, color: '#D97706' },
      ],
    },
  }),
];

// ============================================================================
// 4º ANO (EF04MA01 – EF04MA28)
// ============================================================================
const GRADE_4: QuestionGenerator[] = [
  () => {
    const a = randInt(2, 7);
    const b = randInt(1, 8);
    const c = randInt(1, 9);
    const num = a * 10000 + b * 1000 + c * 10;
    return {
      unit: 'Números',
      bnccCode: 'EF04MA02',
      prompt: `Qual número é igual a ${a} × 10 000 + ${b} × 1 000 + ${c} × 10?`,
      correct: num.toLocaleString('pt-BR'),
      distractors: [
        (a * 10000 + b * 100 + c * 10).toLocaleString('pt-BR'),
        (a * 1000 + b * 100 + c).toLocaleString('pt-BR'),
        (a * 10000 + b * 1000 + c * 100).toLocaleString('pt-BR'),
      ],
      explanation: `${a * 10000} + ${b * 1000} + ${c * 10} = ${num.toLocaleString('pt-BR')}.`,
    };
  },
  () => {
    const a = randInt(12, 25);
    const b = randInt(6, 9);
    const ans = a * b;
    return {
      unit: 'Números',
      bnccCode: 'EF04MA06',
      prompt: `Uma arquibancada tem ${b} fileiras com ${a} assentos em cada. Quantos assentos há no total?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-b, b, -10, 10]),
      explanation: `Multiplicando ${a} × ${b}, obtemos ${ans} assentos.`,
    };
  },
  () => {
    const divisor = pick([12, 15, 20]);
    const q = randInt(4, 8);
    const total = divisor * q;
    return {
      unit: 'Números',
      bnccCode: 'EF04MA07',
      prompt: `Foram embaladas ${total} miniaturas em caixas com ${divisor} unidades cada. Quantas caixas ficaram cheias?`,
      correct: String(q),
      distractors: uniqueNumDistractors(q, [-2, -1, 1, 2, 3]),
      explanation: `${total} ÷ ${divisor} = ${q} caixas completas.`,
    };
  },
  () => {
    const karts = randInt(3, 5);
    const colors = randInt(3, 4);
    const ans = karts * colors;
    return {
      unit: 'Números',
      bnccCode: 'EF04MA08',
      prompt: `Você pode escolher entre ${karts} modelos de kart e ${colors} cores de pintura. Quantas combinações diferentes existem?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-(karts + colors) + ans === 0 ? 2 : (karts + colors) - ans, -2, 2, 4]),
      explanation: `Combinando cada modelo com cada cor: ${karts} × ${colors} = ${ans} combinações.`,
    };
  },
  () => ({
    unit: 'Números',
    bnccCode: 'EF04MA09',
    prompt: 'Qual fração representa a parte pintada desta barra dividida em 4 partes iguais?',
    correct: '1/4',
    distractors: ['1/3', '1/2', '3/4'],
    explanation: 'A barra tem 4 partes iguais e 1 está pintada: fração unitária 1/4.',
    visual: { kind: 'fraction', numerator: 1, denominator: 4 },
  }),
  () => {
    const reais = randInt(5, 14);
    const cents = pick([25, 50, 75]);
    const total = reais + cents / 100;
    const add = 2.5;
    const ans = total + add;
    return {
      unit: 'Números',
      bnccCode: 'EF04MA10',
      prompt: `Um ingresso custa R$ ${formatBR(total)} e a pipoca custa R$ ${formatBR(add)}. Quanto custam os dois juntos?`,
      correct: `R$ ${formatBR(ans)}`,
      distractors: [
        `R$ ${formatBR(ans + 1)}`,
        `R$ ${formatBR(ans - 0.5)}`,
        `R$ ${formatBR(ans + 0.5)}`,
      ],
      explanation: `Somando reais e centavos: ${formatBR(total)} + ${formatBR(add)} = R$ ${formatBR(ans)}.`,
    };
  },
  () => {
    const x = randInt(14, 38);
    const add = randInt(12, 28);
    const sum = x + add;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF04MA15',
      prompt: `Qual número desconhecido torna a igualdade verdadeira?  ? + ${add} = ${sum}`,
      correct: String(x),
      distractors: uniqueNumDistractors(x, [-4, -2, 2, 4, 10]),
      explanation: `Usando a operação inversa, ${sum} − ${add} = ${x}.`,
    };
  },
  () => {
    const m = pick([6, 7, 8, 9]);
    const ans = m * 5;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF04MA11',
      prompt: `Observe a sequência de múltiplos de ${m}: ${m}, ${m * 2}, ${m * 3}, ${m * 4}, ___. Qual é o próximo?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-m, m, -2, 3]),
      explanation: `O 5º múltiplo positivo de ${m} é ${m} × 5 = ${ans}.`,
    };
  },
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF04MA18',
    prompt: 'Este ângulo de 90°, igual ao canto de um esquadro, é chamado de:',
    correct: 'Ângulo reto',
    distractors: ['Ângulo raso', 'Ângulo agudo', 'Ângulo obtuso'],
    explanation: 'Um ângulo de 90° é chamado de ângulo reto.',
    visual: { kind: 'angle', degrees: 90, showDegrees: false },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF04MA16',
    prompt: 'Duas faixas retas de uma pista que seguem sempre na mesma direção e nunca se cruzam são chamadas de retas:',
    correct: 'Paralelas',
    distractors: ['Perpendiculares', 'Concorrentes', 'Curvas'],
    explanation: 'Retas paralelas mantêm sempre a mesma distância e nunca se encontram.',
  }),
  () => {
    const b = randInt(6, 12);
    const h = randInt(3, 5);
    const p = 2 * (b + h);
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF04MA20',
      prompt: `Qual é o PERÍMETRO de uma placa retangular de ${b} m de largura por ${h} m de altura?`,
      correct: `${p} m`,
      distractors: uniqueNumDistractors(p, [b * h - p, -(b + h), 4, -4], (n) => `${n} m`),
      explanation: `O perímetro é a soma de todos os lados: ${b} + ${h} + ${b} + ${h} = ${p} m.`,
      visual: { kind: 'shape', shape: 'rectangle', labels: [`${b} m`, `${h} m`] },
    };
  },
  () => {
    const min = randInt(16, 20);
    const max = randInt(28, 34);
    const diff = max - min;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF04MA23',
      prompt: `Na pista, a temperatura mínima foi de ${min} °C e a máxima foi de ${max} °C. Qual foi a variação de temperatura?`,
      correct: `${diff} °C`,
      distractors: uniqueNumDistractors(diff, [-2, 2, 4, -3], (n) => `${n} °C`),
      explanation: `A variação é a diferença entre máxima e mínima: ${max} − ${min} = ${diff} °C.`,
    };
  },
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF04MA22',
    prompt: 'Uma corrida começou às 14h20 e durou 45 minutos. A que horas terminou?',
    correct: '15h05',
    distractors: ['14h65', '15h15', '14h55'],
    explanation: '14h20 + 40 min = 15h00; somando mais 5 minutos chegamos a 15h05.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF04MA25',
    prompt: 'Um conjunto de pneus custava R$ 80 e recebeu R$ 15 de desconto. Quanto o piloto pagou?',
    correct: 'R$ 65',
    distractors: ['R$ 95', 'R$ 75', 'R$ 55'],
    explanation: 'Desconto significa subtrair do preço original: 80 − 15 = R$ 65.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF04MA26',
    prompt:
      'Uma roleta tem 5 fatias azuis, 2 amarelas e 1 vermelha do mesmo tamanho. Qual cor tem MAIOR chance de ser sorteada?',
    correct: 'Azul',
    distractors: ['Amarela', 'Vermelha', 'Todas têm a mesma chance'],
    explanation: 'A cor azul ocupa a maior quantidade de fatias (5 de 8), tendo maior chance.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF04MA27',
    prompt: 'Observe o gráfico de pontos na Copa Doce. Qual é a diferença entre o 1º colocado e o 4º colocado?',
    correct: '25 pontos',
    distractors: ['15 pontos', '20 pontos', '30 pontos'],
    explanation: 'O 1º colocado fez 45 pontos e o 4º fez 20 pontos: 45 − 20 = 25 pontos.',
    visual: {
      kind: 'bars',
      title: 'Pontuação da Copa Doce',
      bars: [
        { label: '1º', value: 45, color: '#10B981' },
        { label: '2º', value: 38, color: '#2563EB' },
        { label: '3º', value: 30, color: '#F59E0B' },
        { label: '4º', value: 20, color: '#EC4899' },
      ],
    },
  }),
];

// ============================================================================
// 5º ANO (EF05MA01 – EF05MA25)
// ============================================================================
const GRADE_5: QuestionGenerator[] = [
  () => {
    const pct = pick([10, 25, 50, 75]);
    const base = pick([80, 120, 200, 400]);
    const ans = (pct * base) / 100;
    return {
      unit: 'Números',
      bnccCode: 'EF05MA06',
      prompt: `Um piloto completou ${pct}% de uma prova de ${base} km. Quantos quilômetros ele já percorreu?`,
      correct: `${ans} km`,
      distractors: uniqueNumDistractors(ans, [-10, 10, 20, -20, 15], (n) => `${n} km`),
      explanation: `${pct}% de ${base} equivale a (${pct} ÷ 100) × ${base} = ${ans} km.`,
    };
  },
  () => ({
    unit: 'Números',
    bnccCode: 'EF05MA04',
    prompt: 'Qual das frações abaixo é EQUIVALENTE a 2/3?',
    correct: '6/9',
    distractors: ['4/9', '3/6', '6/12'],
    explanation: 'Multiplicando numerador e denominador de 2/3 por 3, obtemos 6/9.',
    visual: { kind: 'fraction', numerator: 2, denominator: 3 },
  }),
  () => ({
    unit: 'Números',
    bnccCode: 'EF05MA05',
    prompt: 'Qual número decimal corresponde à fração 3/4?',
    correct: '0,75',
    distractors: ['0,34', '0,25', '0,50'],
    explanation: 'Dividindo 3 por 4 (três quartos), encontramos 0,75.',
    visual: { kind: 'fraction', numerator: 3, denominator: 4 },
  }),
  () => {
    const unitPrice = pick([3.5, 4.2, 6.5, 7.5]);
    const qty = randInt(3, 6);
    const ans = unitPrice * qty;
    return {
      unit: 'Números',
      bnccCode: 'EF05MA08',
      prompt: `Cada garrafa de suco custa R$ ${formatBR(unitPrice)}. Quanto custam ${qty} garrafas?`,
      correct: `R$ ${formatBR(ans)}`,
      distractors: [
        `R$ ${formatBR(ans + unitPrice)}`,
        `R$ ${formatBR(ans - 1)}`,
        `R$ ${formatBR(ans + 2)}`,
      ],
      explanation: `Multiplicando ${formatBR(unitPrice)} × ${qty}, obtemos R$ ${formatBR(ans)}.`,
    };
  },
  () => {
    const a = randInt(4, 6);
    const b = randInt(3, 5);
    const ans = a * b;
    return {
      unit: 'Números',
      bnccCode: 'EF05MA09',
      prompt: `Uma equipe tem ${a} modelos de capacete e ${b} modelos de luvas. De quantas formas diferentes o piloto pode combinar 1 capacete e 1 par de luvas?`,
      correct: `${ans} formas`,
      distractors: uniqueNumDistractors(ans, [a + b - ans, -2, 2, 4], (n) => `${n} formas`),
      explanation: `Pelo princípio multiplicativo, ${a} × ${b} = ${ans} combinações.`,
    };
  },
  () => {
    const liters = pick([2, 3, 4]);
    const km = liters * 12;
    const targetLiters = liters * 3;
    const ans = km * 3;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF05MA12',
      prompt: `Com ${liters} litros de combustível, o kart percorre ${km} km. Mantendo o ritmo, quantos quilômetros percorrerá com ${targetLiters} litros?`,
      correct: `${ans} km`,
      distractors: uniqueNumDistractors(ans, [-12, 12, -24, 24], (n) => `${n} km`),
      explanation: `Como ${targetLiters} é o triplo de ${liters}, a distância também triplica: 3 × ${km} = ${ans} km.`,
    };
  },
  () => {
    const small = randInt(8, 16);
    const big = small * 2;
    const total = small + big;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF05MA13',
      prompt: `Um prêmio de ${total} pontos foi dividido entre dois pilotos, de modo que um ganhou o DOBRO do outro. Quanto ganhou o piloto com a parte MAIOR?`,
      correct: `${big} pontos`,
      distractors: [
        `${small} pontos`,
        `${total / 2 === Math.floor(total / 2) ? total / 2 : small + 4} pontos`,
        `${big + 6} pontos`,
      ],
      explanation: `Dividindo ${total} em 3 partes iguais, cada parte vale ${small}. A parte maior tem 2 partes: ${big} pontos.`,
    };
  },
  () => {
    const k = randInt(4, 9);
    const x = randInt(5, 11);
    const prod = k * x;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF05MA11',
      prompt: `Determine o valor desconhecido na igualdade: ${k} × ? = ${prod}`,
      correct: String(x),
      distractors: uniqueNumDistractors(x, [-2, -1, 1, 2, 3]),
      explanation: `Dividindo ambos os lados por ${k}: ${prod} ÷ ${k} = ${x}.`,
    };
  },
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF05MA15',
    prompt:
      'No plano cartesiano (1º quadrante), um carro sai do ponto (2, 3), anda 4 unidades para a direita e 2 para cima. Em qual coordenada ele chega?',
    correct: '(6, 5)',
    distractors: ['(4, 7)', '(5, 6)', '(6, 1)'],
    explanation: 'Para a direita somamos em x (2 + 4 = 6) e para cima somamos em y (3 + 2 = 5): ponto (6, 5).',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF05MA17',
    prompt: 'Qual é o nome do polígono que possui exatamente 6 lados e 6 ângulos?',
    correct: 'Hexágono',
    distractors: ['Pentágono', 'Octógono', 'Quadrilátero'],
    explanation: 'Hexágono é o polígono de 6 lados.',
    visual: { kind: 'shape', shape: 'hexagon' },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF05MA18',
    prompt:
      'Ao ampliar um quadrado dobrando a medida de cada lado em uma malha quadriculada, o que acontece com seus ângulos internos?',
    correct: 'Permanecem iguais (90°)',
    distractors: [
      'Também dobram para 180°',
      'Ficam reduzidos pela metade',
      'Passam a medir 45°',
    ],
    explanation: 'Em ampliações e reduções proporcionais, os ângulos correspondentes permanecem congruentes (iguais).',
  }),
  () => {
    const km = pick([2.5, 3.2, 4.5, 1.8]);
    const meters = Math.round(km * 1000);
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF05MA19',
      prompt: `Uma pista de corrida tem ${formatBR(km, 1)} km de extensão. Quantos metros ela mede?`,
      correct: `${meters.toLocaleString('pt-BR')} m`,
      distractors: [
        `${Math.round(km * 100).toLocaleString('pt-BR')} m`,
        `${Math.round(km * 10).toLocaleString('pt-BR')} m`,
        `${Math.round(km * 10000).toLocaleString('pt-BR')} m`,
      ],
      explanation: `Como 1 km = 1 000 m, ${formatBR(km, 1)} × 1 000 = ${meters.toLocaleString('pt-BR')} m.`,
    };
  },
  () => {
    const l = randInt(3, 5);
    const w = randInt(2, 4);
    const h = randInt(2, 3);
    const vol = l * w * h;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF05MA21',
      prompt: `Um bloco retangular é formado por cubinhos de 1 cm³: são ${l} de comprimento, ${w} de largura e ${h} de altura. Qual é o volume?`,
      correct: `${vol} cm³`,
      distractors: uniqueNumDistractors(vol, [l + w + h - vol, -4, 4, 6], (n) => `${n} cm³`),
      explanation: `Multiplicando as três dimensões: ${l} × ${w} × ${h} = ${vol} cubinhos (cm³).`,
    };
  },
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF05MA20',
    prompt:
      'Um retângulo tem lados 6 cm e 2 cm, e um quadrado tem lados de 4 cm. Comparando os dois, podemos afirmar que:',
    correct: 'Têm o mesmo perímetro (16 cm), mas áreas diferentes',
    distractors: [
      'Têm a mesma área e o mesmo perímetro',
      'Têm a mesma área, mas perímetros diferentes',
      'O retângulo tem área maior que o quadrado',
    ],
    explanation: 'Ambos têm perímetro 16 cm, mas o retângulo tem área 12 cm² e o quadrado tem área 16 cm².',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF05MA23',
    prompt:
      'Em um sorteio justo com 8 fichas numeradas de 1 a 8, qual é a probabilidade de tirar um número PAR?',
    correct: '4/8 (ou 1/2)',
    distractors: ['1/8', '2/8', '6/8'],
    explanation: 'Há 4 números pares (2, 4, 6, 8) entre 8 fichas equiprováveis: 4/8 = 1/2.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF05MA24',
    prompt: 'No gráfico de público do autódromo (em centenas), qual dia teve o MENOR público?',
    correct: 'Quinta',
    distractors: ['Sexta', 'Sábado', 'Domingo'],
    explanation: 'A coluna mais baixa é a de Quinta, com 3 centenas (300 pessoas).',
    visual: {
      kind: 'bars',
      title: 'Público (centenas)',
      bars: [
        { label: 'Qui', value: 3, color: '#14B8A6' },
        { label: 'Sex', value: 6, color: '#0EA5E9' },
        { label: 'Sáb', value: 9, color: '#F59E0B' },
        { label: 'Dom', value: 12, color: '#EC4899' },
      ],
    },
  }),
];

// ============================================================================
// 6º ANO (EF06MA01 – EF06MA34)
// ============================================================================
const GRADE_6: QuestionGenerator[] = [
  () => ({
    unit: 'Números',
    bnccCode: 'EF06MA05',
    prompt: 'Entre os números abaixo, qual é um NÚMERO PRIMO?',
    correct: '29',
    distractors: ['21', '27', '33'],
    explanation: '29 só é divisível por 1 e por ele mesmo. Já 21, 27 e 33 são múltiplos de 3.',
  }),
  () => ({
    unit: 'Números',
    bnccCode: 'EF06MA05',
    prompt: 'Qual destes números é divisível ao mesmo tempo por 2 e por 3 (logo, divisível por 6)?',
    correct: '138',
    distractors: ['124', '135', '142'],
    explanation: '138 é par (divisível por 2) e a soma de seus algarismos é 1+3+8=12 (divisível por 3).',
  }),
  () => {
    const base = pick([2, 3, 4, 5]);
    const exp = base === 2 ? pick([4, 5]) : 3;
    const ans = Math.pow(base, exp);
    return {
      unit: 'Números',
      bnccCode: 'EF06MA03',
      prompt: `Qual é o valor da potência ${base}${exp === 3 ? '³' : exp === 4 ? '⁴' : '⁵'}?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [base * exp - ans, -base, base, 10]),
      explanation: `Multiplicando a base ${base} por ela mesma ${exp} vezes, obtemos ${ans}.`,
    };
  },
  () => {
    const denom = pick([4, 5, 8]);
    const num = denom === 4 ? 3 : denom === 5 ? 2 : 5;
    const total = denom * randInt(6, 12);
    const ans = (total / denom) * num;
    return {
      unit: 'Números',
      bnccCode: 'EF06MA09',
      prompt: `Um tanque tem capacidade para ${total} litros e está com ${num}/${denom} de combustível. Quantos litros há no tanque?`,
      correct: `${ans} L`,
      distractors: uniqueNumDistractors(ans, [-denom, denom, -5, 5], (n) => `${n} L`),
      explanation: `Dividimos ${total} por ${denom} (= ${total / denom}) e multiplicamos por ${num}: ${ans} L.`,
    };
  },
  () => ({
    unit: 'Números',
    bnccCode: 'EF06MA10',
    prompt: 'Calcule a soma das frações: 1/4 + 1/2.',
    correct: '3/4',
    distractors: ['2/6', '2/4', '1/6'],
    explanation: 'Escrevendo 1/2 como 2/4, temos 1/4 + 2/4 = 3/4.',
  }),
  () => {
    const base = pick([150, 200, 250, 300]);
    const pct = pick([20, 30, 40]);
    const ans = (base * pct) / 100;
    return {
      unit: 'Números',
      bnccCode: 'EF06MA13',
      prompt: `Em uma corrida com ${base} pontos em disputa, um bônus vale ${pct}% do total. Quantos pontos vale esse bônus?`,
      correct: `${ans} pontos`,
      distractors: uniqueNumDistractors(ans, [-15, 15, -10, 20], (n) => `${n} pontos`),
      explanation: `10% de ${base} é ${base / 10}; logo ${pct}% é ${pct / 10} × ${base / 10} = ${ans}.`,
    };
  },
  () => {
    const x = randInt(6, 15);
    const mult = pick([3, 4, 5]);
    const add = randInt(4, 12);
    const right = mult * x + add;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF06MA14',
      prompt: `Qual valor de ? torna verdadeira a igualdade: ${mult} × ? + ${add} = ${right}?`,
      correct: String(x),
      distractors: uniqueNumDistractors(x, [-2, -1, 1, 2, 3]),
      explanation: `Subtraindo ${add} dos dois lados, ${mult} × ? = ${right - add}; dividindo por ${mult}, ? = ${x}.`,
    };
  },
  () => {
    const unit = randInt(6, 12);
    const a = unit * 2;
    const b = unit * 3;
    const total = a + b;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF06MA15',
      prompt: `Dois pilotos dividiram ${total} peças na razão de 2 para 3. Quantas peças recebeu quem ficou com a parte maior?`,
      correct: `${b} peças`,
      distractors: [`${a} peças`, `${total / 2} peças`, `${b + 4} peças`],
      explanation: `2 + 3 = 5 partes iguais de ${unit} peças cada. A parte maior tem 3 × ${unit} = ${b} peças.`,
    };
  },
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF06MA19',
    prompt: 'Como se classifica um triângulo que possui os 3 lados com medidas diferentes?',
    correct: 'Escaleno',
    distractors: ['Equilátero', 'Isósceles', 'Regular'],
    explanation: 'Triângulo escaleno tem 3 lados diferentes; isósceles tem 2 iguais; equilátero tem 3 iguais.',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF06MA17',
    prompt: 'Quantas faces, vértices e arestas possui um prisma de base triangular?',
    correct: '5 faces, 6 vértices e 9 arestas',
    distractors: [
      '4 faces, 4 vértices e 6 arestas',
      '6 faces, 8 vértices e 12 arestas',
      '5 faces, 5 vértices e 8 arestas',
    ],
    explanation: 'O prisma triangular tem 2 bases triangulares + 3 faces laterais (5 faces), 6 vértices e 9 arestas.',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF06MA20',
    prompt: 'Todo quadrado também pode ser classificado como retângulo e losango?',
    correct: 'Sim, pois tem 4 ângulos retos e 4 lados iguais',
    distractors: [
      'Não, o quadrado nunca é retângulo',
      'Apenas como retângulo, nunca losango',
      'Não, pois o quadrado não é quadrilátero',
    ],
    explanation: 'Como tem 4 ângulos de 90° (retângulo) e 4 lados congruentes (losango), o quadrado pertence às duas classes.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF06MA25',
    prompt: 'Este ângulo mede 130°. Como ele é classificado?',
    correct: 'Ângulo obtuso',
    distractors: ['Ângulo agudo', 'Ângulo reto', 'Ângulo raso'],
    explanation: 'Ângulos maiores que 90° e menores que 180° são classificados como obtusos.',
    visual: { kind: 'angle', degrees: 130, showDegrees: true },
  }),
  () => {
    const b = randInt(6, 12);
    const h = randInt(4, 8);
    const area = (b * h) / 2;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF06MA24',
      prompt: `Uma bandeira triangular tem base de ${b} cm e altura de ${h} cm. Qual é a sua área?`,
      correct: `${area} cm²`,
      distractors: uniqueNumDistractors(area, [b * h - area, -4, 4, 6], (n) => `${n} cm²`),
      explanation: `A área do triângulo é (base × altura) ÷ 2 = (${b} × ${h}) ÷ 2 = ${area} cm².`,
      visual: { kind: 'shape', shape: 'rightTriangle', labels: [`${h} cm`, `${b} cm`, ''] },
    };
  },
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF06MA29',
    prompt: 'Se triplicarmos a medida do lado de um quadrado, o que acontece com o perímetro e com a área?',
    correct: 'O perímetro triplica e a área fica 9 vezes maior',
    distractors: [
      'Ambos triplicam (3 vezes maiores)',
      'O perímetro dobra e a área triplica',
      'O perímetro fica 9 vezes maior e a área triplica',
    ],
    explanation: 'O perímetro é proporcional ao lado (×3), enquanto a área varia com o quadrado do lado (3² = 9 vezes).',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF06MA30',
    prompt: 'Em uma urna há 3 bolas azuis e 7 bolas amarelas. Qual a probabilidade, em porcentagem, de sortear uma bola azul?',
    correct: '30%',
    distractors: ['3%', '33%', '70%'],
    explanation: 'São 3 favoráveis em 10 possíveis: 3/10 = 0,30 = 30%.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF06MA34',
    prompt: 'Em um fluxograma que decide se um número natural é par ou ímpar, qual teste devemos fazer?',
    correct: 'Verificar se o resto da divisão por 2 é zero',
    distractors: [
      'Verificar se o número é maior que 10',
      'Somar 2 e ver se passa de 100',
      'Dividir por 3 e conferir se o resto é 1',
    ],
    explanation: 'Um número natural é par se, e somente se, o resto da divisão por 2 for igual a 0.',
  }),
];

// ============================================================================
// 7º ANO (EF07MA01 – EF07MA37)
// ============================================================================
const GRADE_7: QuestionGenerator[] = [
  () => {
    const a = randInt(-14, -4);
    const b = randInt(5, 18);
    const ans = a + b;
    return {
      unit: 'Números',
      bnccCode: 'EF07MA04',
      prompt: `Um termômetro marcava ${a} °C de madrugada e a temperatura subiu ${b} °C. Qual passou a ser a temperatura?`,
      correct: `${ans} °C`,
      distractors: uniqueNumDistractors(ans, [-4, 4, -2 * b, 2], (n) => `${n} °C`, true),
      explanation: `Calculando (${a}) + ${b}, obtemos ${ans} °C.`,
    };
  },
  () => {
    const a = randInt(-9, -2);
    const b = randInt(-7, -2);
    const ans = a * b;
    return {
      unit: 'Números',
      bnccCode: 'EF07MA11',
      prompt: `Qual é o resultado da multiplicação (${a}) × (${b})?`,
      correct: String(ans),
      distractors: [String(-ans), String(a + b), String(ans + Math.abs(a))],
      explanation: `Na multiplicação de dois números negativos, o produto é positivo: (${a}) × (${b}) = ${ans}.`,
    };
  },
  () => ({
    unit: 'Números',
    bnccCode: 'EF07MA01',
    prompt: 'Dois semáforos da pista piscam juntos agora: um a cada 12 s e outro a cada 18 s. Em quantos segundos piscarão juntos novamente?',
    correct: '36 segundos',
    distractors: ['6 segundos', '24 segundos', '72 segundos'],
    explanation: 'O encontro ocorre no MMC(12, 18) = 36 segundos.',
  }),
  () => {
    const price = pick([80, 120, 200, 250]);
    const pct = pick([10, 20]);
    const isDiscount = Math.random() > 0.5;
    const ans = isDiscount ? price * (1 - pct / 100) : price * (1 + pct / 100);
    return {
      unit: 'Números',
      bnccCode: 'EF07MA02',
      prompt: isDiscount
        ? `Um pneu esportivo de R$ ${price} teve desconto de ${pct}%. Qual é o novo preço?`
        : `Um capacete de R$ ${price} teve acréscimo de ${pct}%. Qual é o novo preço?`,
      correct: `R$ ${ans}`,
      distractors: uniqueNumDistractors(
        ans,
        [isDiscount ? (price * pct) / 100 * 2 : -(price * pct) / 100 * 2, -10, 10],
        (n) => `R$ ${n}`
      ),
      explanation: `${pct}% de ${price} = ${(price * pct) / 100}. Logo, ${price} ${isDiscount ? '−' : '+'} ${(price * pct) / 100} = R$ ${ans}.`,
    };
  },
  () => ({
    unit: 'Números',
    bnccCode: 'EF07MA09',
    prompt: 'Na garagem há 12 karts elétricos e 18 a gasolina. Qual fração irredutível expressa a razão entre karts elétricos e a gasolina?',
    correct: '2/3',
    distractors: ['3/2', '2/5', '4/9'],
    explanation: 'Simplificando 12/18 dividindo numerador e denominador por 6, obtemos 2/3.',
  }),
  () => {
    const a = pick([2, 3, 4, 5]);
    const x = randInt(3, 11);
    const b = randInt(5, 17);
    const c = a * x + b;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF07MA18',
      prompt: `Resolva a equação do 1º grau: ${a}x + ${b} = ${c}. Qual é o valor de x?`,
      correct: String(x),
      distractors: uniqueNumDistractors(x, [-2, -1, 1, 2, 3]),
      explanation: `${a}x = ${c} − ${b} = ${c - b}; logo x = ${c - b} ÷ ${a} = ${x}.`,
    };
  },
  () => ({
    unit: 'Álgebra',
    bnccCode: 'EF07MA17',
    prompt: 'A 60 km/h, um carro faz um trajeto em 4 horas. Se aumentar a velocidade para 80 km/h, em quanto tempo fará o mesmo trajeto?',
    correct: '3 horas',
    distractors: ['5 horas', '2 horas', '3,5 horas'],
    explanation: 'Velocidade e tempo são inversamente proporcionais: 60 × 4 = 240 km; 240 ÷ 80 = 3 horas.',
  }),
  () => ({
    unit: 'Álgebra',
    bnccCode: 'EF07MA15',
    prompt: 'Observe a sequência: 4, 7, 10, 13, 16... Qual expressão algébrica fornece o termo da posição n (para n = 1, 2, 3...)?',
    correct: '3n + 1',
    distractors: ['4n', '3n + 4', '2n + 2'],
    explanation: 'Para n = 1: 3(1) + 1 = 4; para n = 2: 3(2) + 1 = 7; para n = 3: 3(3) + 1 = 10.',
  }),
  () => {
    const a1 = randInt(35, 70);
    const a2 = randInt(40, 75);
    const a3 = 180 - a1 - a2;
    return {
      unit: 'Geometria',
      bnccCode: 'EF07MA24',
      prompt: `Dois ângulos internos de um triângulo medem ${a1}° e ${a2}°. Quanto mede o terceiro ângulo?`,
      correct: `${a3}°`,
      distractors: uniqueNumDistractors(a3, [-10, 10, 20, -15], (n) => `${n}°`),
      explanation: `A soma dos ângulos internos de qualquer triângulo é 180°: 180° − (${a1}° + ${a2}°) = ${a3}°.`,
    };
  },
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF07MA24',
    prompt: 'Qual conjunto de medidas NÃO pode formar um triângulo?',
    correct: '2 cm, 3 cm e 6 cm',
    distractors: ['3 cm, 4 cm e 5 cm', '5 cm, 5 cm e 8 cm', '4 cm, 6 cm e 7 cm'],
    explanation: 'Pela condição de existência, cada lado deve ser menor que a soma dos outros dois; mas 6 > 2 + 3.',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF07MA20',
    prompt: 'No plano cartesiano, qual é o ponto simétrico de P(4, −3) em relação ao eixo y?',
    correct: '(−4, −3)',
    distractors: ['(4, 3)', '(−4, 3)', '(−3, 4)'],
    explanation: 'Na reflexão pelo eixo y, troca-se apenas o sinal da coordenada x: (−4, −3).',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF07MA27',
    prompt: 'Quanto mede cada ângulo interno de um triângulo equilátero?',
    correct: '60°',
    distractors: ['45°', '90°', '120°'],
    explanation: 'Os três ângulos são iguais e somam 180°: 180° ÷ 3 = 60°.',
  }),
  () => {
    const d = pick([10, 20, 30]);
    const c = Math.round(d * 3.14 * 10) / 10;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF07MA33',
      prompt: `Usando π ≈ 3,14, qual é o comprimento de uma pista circular cujo diâmetro mede ${d} m?`,
      correct: `${formatBR(c, 1)} m`,
      distractors: [
        `${formatBR(c / 2, 1)} m`,
        `${formatBR(c * 2, 1)} m`,
        `${formatBR(d * 3, 1)} m`,
      ],
      explanation: `O comprimento da circunferência é C = π × diâmetro ≈ 3,14 × ${d} = ${formatBR(c, 1)} m.`,
    };
  },
  () => {
    const a = randInt(4, 7);
    const b = randInt(3, 5);
    const c = randInt(2, 4);
    const vol = a * b * c;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF07MA30',
      prompt: `Qual é o volume de um baú de ferramentas em formato de bloco retangular com ${a} dm × ${b} dm × ${c} dm?`,
      correct: `${vol} dm³`,
      distractors: uniqueNumDistractors(vol, [-(a + b + c) + vol === 0 ? 5 : (a + b + c) - vol, -6, 6, 10], (n) => `${n} dm³`),
      explanation: `Volume = comprimento × largura × altura = ${a} × ${b} × ${c} = ${vol} dm³.`,
    };
  },
  () => {
    const v1 = randInt(6, 10);
    const v2 = v1 + 2;
    const v3 = v1 + 4;
    const v4 = v1 + 6;
    const mean = (v1 + v2 + v3 + v4) / 4;
    return {
      unit: 'Probabilidade e estatística',
      bnccCode: 'EF07MA35',
      prompt: `Os tempos de 4 voltas foram ${v1} s, ${v2} s, ${v3} s e ${v4} s. Qual é a MÉDIA aritmética desses tempos?`,
      correct: `${mean} s`,
      distractors: uniqueNumDistractors(mean, [-2, -1, 1, 2], (n) => `${n} s`),
      explanation: `Somando os 4 tempos (${v1 + v2 + v3 + v4}) e dividindo por 4, a média é ${mean} s.`,
    };
  },
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF07MA35',
    prompt: 'As notas de uma equipe nas corridas foram: 12, 18, 25, 15 e 30. Qual é a AMPLITUDE desse conjunto de dados?',
    correct: '18',
    distractors: ['20', '15', '12'],
    explanation: 'A amplitude é a diferença entre o maior e o menor valor: 30 − 12 = 18.',
  }),
];

// ============================================================================
// 8º ANO (EF08MA01 – EF08MA27)
// ============================================================================
const GRADE_8: QuestionGenerator[] = [
  () => ({
    unit: 'Números',
    bnccCode: 'EF08MA01',
    prompt: 'Como se escreve o número 450 000 em NOTAÇÃO CIENTÍFICA?',
    correct: '4,5 × 10⁵',
    distractors: ['45 × 10⁴', '4,5 × 10⁴', '0,45 × 10⁶'],
    explanation: 'Na notação científica, a mantissa fica entre 1 e 10: 450 000 = 4,5 × 10⁵.',
  }),
  () => ({
    unit: 'Números',
    bnccCode: 'EF08MA02',
    prompt: 'Como podemos escrever √25 como uma potência de expoente fracionário?',
    correct: '25^(1/2)',
    distractors: ['25²', '25^(−2)', '2^(1/25)'],
    explanation: 'A raiz quadrada de um número positivo equivale à potência de expoente 1/2.',
  }),
  () => ({
    unit: 'Números',
    bnccCode: 'EF08MA05',
    prompt: 'Qual é a fração geratriz da dízima periódica 0,777...?',
    correct: '7/9',
    distractors: ['7/10', '7/99', '77/100'],
    explanation: 'Para uma dízima simples de 1 algarismo no período, dividimos o período por 9: 7/9.',
  }),
  () => {
    const a = randInt(2, 4);
    const b = randInt(3, 5);
    const c = randInt(2, 3);
    const ans = a * b * c;
    return {
      unit: 'Números',
      bnccCode: 'EF08MA03',
      prompt: `Um piloto escolhe ${a} motores, ${b} tipos de pneu e ${c} aerofólios. Quantas configurações distintas de kart podem ser montadas?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [a + b + c - ans, -4, 4, 6]),
      explanation: `Pelo princípio multiplicativo da contagem: ${a} × ${b} × ${c} = ${ans}.`,
    };
  },
  () => {
    const x = randInt(2, 6);
    const y = randInt(1, 5);
    const val = 3 * x - 2 * y + 5;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF08MA06',
      prompt: `Qual é o valor numérico da expressão 3x − 2y + 5 para x = ${x} e y = ${y}?`,
      correct: String(val),
      distractors: uniqueNumDistractors(val, [-2, 2, 4, -4]),
      explanation: `Substituindo: 3(${x}) − 2(${y}) + 5 = ${3 * x} − ${2 * y} + 5 = ${val}.`,
    };
  },
  () => {
    const x = randInt(4, 9);
    const y = randInt(2, 6);
    const sum = x + y;
    const diff = x - y;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF08MA08',
      prompt: `No sistema de equações { x + y = ${sum}  e  x − y = ${diff} }, qual é o valor de x?`,
      correct: String(x),
      distractors: uniqueNumDistractors(x, [y - x === 0 ? 2 : y - x, -2, 2, 3]),
      explanation: `Somando as duas equações: 2x = ${sum + diff}, portanto x = ${x} (e y = ${y}).`,
    };
  },
  () => {
    const a = pick([2, 3, 4]);
    const r = pick([3, 4, 5, 6]);
    const b = a * r * r;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF08MA09',
      prompt: `Qual é a raiz POSITIVA da equação do 2º grau ${a}x² = ${b}?`,
      correct: String(r),
      distractors: uniqueNumDistractors(r, [-1, 1, 2, r * r - r]),
      explanation: `Dividindo por ${a}, temos x² = ${r * r}; logo a solução positiva é x = √${r * r} = ${r}.`,
    };
  },
  () => ({
    unit: 'Álgebra',
    bnccCode: 'EF08MA12',
    prompt: 'Na fórmula d = 80t (distância a velocidade constante de 80 km/h), a distância d e o tempo t são grandezas:',
    correct: 'Diretamente proporcionais',
    distractors: [
      'Inversamente proporcionais',
      'Não proporcionais',
      'Constantes entre si',
    ],
    explanation: 'Ao multiplicar o tempo por um fator k, a distância multiplica pelo mesmo fator k (razão constante d/t = 80).',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF08MA16',
    prompt: 'Qual é a medida do ângulo central de um hexágono regular inscrito em uma circunferência?',
    correct: '60°',
    distractors: ['45°', '90°', '120°'],
    explanation: 'Uma volta completa tem 360°; dividindo em 6 partes iguais: 360° ÷ 6 = 60°.',
    visual: { kind: 'shape', shape: 'hexagon' },
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF08MA17',
    prompt: 'A semirreta que divide um ângulo em dois ângulos congruentes (de mesma medida) é chamada de:',
    correct: 'Bissetriz',
    distractors: ['Mediatriz', 'Diagonal', 'Hipotenusa'],
    explanation: 'A bissetriz parte do vértice e divide o ângulo exatamente ao meio.',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF08MA18',
    prompt: 'Deslocar uma figura em linha reta no plano, sem girá-la nem inverter seu formato, é uma transformação de:',
    correct: 'Translação',
    distractors: ['Rotação', 'Reflexão', 'Homotetia'],
    explanation: 'A translação desliza todos os pontos da figura na mesma direção, sentido e distância.',
  }),
  () => {
    const r = pick([4, 5, 6, 10]);
    const area = r * r;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF08MA19',
      prompt: `Um círculo de pódio tem raio r = ${r} m. Qual é a sua área em função de π?`,
      correct: `${area}π m²`,
      distractors: [`${2 * r}π m²`, `${area * 2}π m²`, `${r}π m²`],
      explanation: `A área do círculo é A = π · r² = π · ${r}² = ${area}π m².`,
      visual: { kind: 'shape', shape: 'circle', labels: [`r = ${r} m`] },
    };
  },
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF08MA20',
    prompt: 'Um reservatório da equipe tem volume interno de 2,5 m³. Quantos LITROS de água cabem nele?',
    correct: '2 500 L',
    distractors: ['25 L', '250 L', '25 000 L'],
    explanation: 'Como 1 m³ = 1 000 L (e 1 dm³ = 1 L), 2,5 m³ equivalem a 2 500 litros.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF08MA22',
    prompt: 'A probabilidade de chuva na corrida é 0,35. Qual é a probabilidade de NÃO chover?',
    correct: '0,65',
    distractors: ['0,35', '0,55', '1,35'],
    explanation: 'A soma das probabilidades de todos os eventos do espaço amostral é 1: 1 − 0,35 = 0,65.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF08MA25',
    prompt: 'As pontuações de um piloto em 5 provas foram: 10, 14, 18, 14 e 24. Qual é a MEDIANA desses valores?',
    correct: '14',
    distractors: ['16', '18', '15'],
    explanation: 'Ordenando os dados: 10, 14, 14, 18, 24. O valor central (3º termo) é a mediana: 14.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF08MA25',
    prompt: 'Na sequência de voltas registradas (em s): 42, 45, 42, 48, 42, 46, qual medida estatística vale 42 por ser o valor que mais se repete?',
    correct: 'Moda',
    distractors: ['Amplitude', 'Média', 'Desvio'],
    explanation: 'A moda é o valor com maior frequência em um conjunto de dados.',
  }),
];

// ============================================================================
// 9º ANO (EF09MA01 – EF09MA23)
// ============================================================================
const GRADE_9: QuestionGenerator[] = [
  () => ({
    unit: 'Números',
    bnccCode: 'EF09MA02',
    prompt: 'Qual dos números abaixo é IRRACIONAL (possui representação decimal infinita e não periódica)?',
    correct: '√2',
    distractors: ['0,333...', '√16', '7/4'],
    explanation: '√2 ≈ 1,4142135... não pode ser escrito como fração de inteiros; já 0,333... = 1/3 e √16 = 4 são racionais.',
  }),
  () => ({
    unit: 'Números',
    bnccCode: 'EF09MA03',
    prompt: 'Qual é o valor da potência com expoente negativo 2⁻³?',
    correct: '1/8',
    distractors: ['−8', '−6', '1/6'],
    explanation: 'Expoente negativo inverte a base: 2⁻³ = 1 / 2³ = 1/8.',
  }),
  () => ({
    unit: 'Números',
    bnccCode: 'EF09MA05',
    prompt: 'Um ingresso de R$ 100 teve aumento de 10% e, depois, desconto de 10% sobre o novo preço. Qual foi o preço final?',
    correct: 'R$ 99',
    distractors: ['R$ 100', 'R$ 90', 'R$ 101'],
    explanation: '100 + 10% = 110; depois 10% de 110 é 11, logo 110 − 11 = R$ 99 (percentuais sucessivos não se anulam).',
  }),
  () => ({
    unit: 'Números',
    bnccCode: 'EF09MA04',
    prompt: 'Calcule o produto em notação científica: (3 × 10⁴) × (2 × 10³).',
    correct: '6 × 10⁷',
    distractors: ['6 × 10¹²', '5 × 10⁷', '6 × 10¹'],
    explanation: 'Multiplicamos os coeficientes (3 × 2 = 6) e somamos os expoentes (4 + 3 = 7): 6 × 10⁷.',
  }),
  () => {
    const a = pick([2, 3, 4]);
    const b = randInt(2, 7);
    const x = randInt(3, 8);
    const ans = a * x + b;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF09MA06',
      prompt: `Dada a função f(x) = ${a}x + ${b}, qual é o valor de f(${x})?`,
      correct: String(ans),
      distractors: uniqueNumDistractors(ans, [-a, a, -b, 2]),
      explanation: `Substituindo x = ${x}: f(${x}) = ${a} · ${x} + ${b} = ${a * x} + ${b} = ${ans}.`,
    };
  },
  () => {
    const speed = pick([60, 80, 90, 120]);
    const hours = pick([2, 3, 4]);
    const dist = speed * hours;
    return {
      unit: 'Álgebra',
      bnccCode: 'EF09MA07',
      prompt: `Um carro percorreu ${dist} km em ${hours} horas. Qual foi a sua velocidade média?`,
      correct: `${speed} km/h`,
      distractors: uniqueNumDistractors(speed, [-15, 15, 20, -20], (n) => `${n} km/h`),
      explanation: `Velocidade média é a razão distância ÷ tempo: ${dist} ÷ ${hours} = ${speed} km/h.`,
    };
  },
  () => ({
    unit: 'Álgebra',
    bnccCode: 'EF09MA09',
    prompt: 'Quais são as raízes da equação do 2º grau x² − 5x + 6 = 0?',
    correct: 'x = 2 e x = 3',
    distractors: ['x = −2 e x = −3', 'x = 1 e x = 6', 'x = 2 e x = −3'],
    explanation: 'Fatorando: (x − 2)(x − 3) = 0, logo as raízes são x = 2 e x = 3.',
  }),
  () => ({
    unit: 'Álgebra',
    bnccCode: 'EF09MA09',
    prompt: 'Usando produtos notáveis, qual é a forma fatorada da expressão x² − 49?',
    correct: '(x − 7)(x + 7)',
    distractors: ['(x − 7)²', '(x + 7)²', '(x − 49)(x + 1)'],
    explanation: 'A diferença de dois quadrados a² − b² se fatora como (a − b)(a + b): (x − 7)(x + 7).',
  }),
  () => {
    const triples: Array<[number, number, number]> = [
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [9, 12, 15],
    ];
    const [a, b, c] = pick(triples);
    return {
      unit: 'Geometria',
      bnccCode: 'EF09MA14',
      prompt: `Em uma rampa em formato de triângulo retângulo, os catetos medem ${a} m e ${b} m. Pelo Teorema de Pitágoras, quanto mede a hipotenusa?`,
      correct: `${c} m`,
      distractors: uniqueNumDistractors(c, [-2, 2, a + b - c, 3], (n) => `${n} m`),
      explanation: `c² = ${a}² + ${b}² = ${a * a} + ${b * b} = ${c * c}, logo c = √${c * c} = ${c} m.`,
      visual: {
        kind: 'shape',
        shape: 'rightTriangle',
        labels: [`${a} m`, `${b} m`, '?'],
      },
    };
  },
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF09MA11',
    prompt: 'Em uma circunferência, um ângulo central mede 80°. Quanto mede um ângulo inscrito que enxerga o mesmo arco?',
    correct: '40°',
    distractors: ['80°', '160°', '20°'],
    explanation: 'O ângulo inscrito mede sempre a metade do ângulo central correspondente ao mesmo arco: 80° ÷ 2 = 40°.',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF09MA16',
    prompt: 'Qual é o ponto médio do segmento que liga A(2, 4) a B(8, 10) no plano cartesiano?',
    correct: '(5, 7)',
    distractors: ['(6, 6)', '(4, 7)', '(10, 14)'],
    explanation: 'Calculamos a média das coordenadas: ((2+8)/2, (4+10)/2) = (5, 7).',
  }),
  () => ({
    unit: 'Geometria',
    bnccCode: 'EF09MA12',
    prompt: 'Dois triângulos são semelhantes com razão de semelhança 2. Se um lado do menor mede 5 cm, quanto mede o lado correspondente no maior?',
    correct: '10 cm',
    distractors: ['7 cm', '25 cm', '2,5 cm'],
    explanation: 'Em triângulos semelhantes, os lados correspondentes são proporcionais: 5 × 2 = 10 cm.',
  }),
  () => ({
    unit: 'Grandezas e medidas',
    bnccCode: 'EF09MA18',
    prompt: 'Na informática, 1 quilobyte (1 KB) na base binária equivale exatamente a quantos bytes?',
    correct: '1 024 bytes',
    distractors: ['1 000 bytes', '512 bytes', '256 bytes'],
    explanation: 'Conforme destaca a BNCC, os prefixos binários de informática usam potências de 2: 2¹⁰ = 1 024 bytes.',
  }),
  () => {
    const r = pick([2, 3, 4]);
    const h = pick([5, 6, 10]);
    const vol = r * r * h;
    return {
      unit: 'Grandezas e medidas',
      bnccCode: 'EF09MA19',
      prompt: `Um tambor cilíndrico de combustível tem raio r = ${r} dm e altura h = ${h} dm. Qual é o seu volume em função de π?`,
      correct: `${vol}π dm³`,
      distractors: [`${r * h}π dm³`, `${2 * r * h}π dm³`, `${vol * 2}π dm³`],
      explanation: `O volume do cilindro é V = π · r² · h = π · ${r}² · ${h} = ${vol}π dm³.`,
    };
  },
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF09MA20',
    prompt: 'Ao lançar duas moedas honestas ao mesmo tempo (eventos independentes), qual é a probabilidade de saírem DUAS CARAS?',
    correct: '1/4 (25%)',
    distractors: ['1/2 (50%)', '1/3 (33%)', '3/4 (75%)'],
    explanation: 'Como os lançamentos são independentes: (1/2) × (1/2) = 1/4 = 25%.',
  }),
  () => ({
    unit: 'Probabilidade e estatística',
    bnccCode: 'EF09MA21',
    prompt: 'Em gráficos divulgados na mídia, qual elemento pode induzir o leitor a achar que uma diferença pequena parece enorme?',
    correct: 'Iniciar o eixo vertical fora do zero (escala truncada)',
    distractors: [
      'Colocar título e fonte dos dados',
      'Usar cores diferentes nas colunas',
      'Mostrar as datas da pesquisa no rodapé',
    ],
    explanation: 'Cortar a escala do eixo vertical exagera visualmente diferenças pequenas entre os dados.',
  }),
];

const GRADE_BANKS: Record<GradeLevel, QuestionGenerator[]> = {
  1: GRADE_1,
  2: GRADE_2,
  3: GRADE_3,
  4: GRADE_4,
  5: GRADE_5,
  6: GRADE_6,
  7: GRADE_7,
  8: GRADE_8,
  9: GRADE_9,
};

export function buildRaceDeck(
  grade: GradeLevel,
  unitFilter: UnitFilter,
  count: number
): RaceQuestion[] {
  const generators = GRADE_BANKS[grade];
  const generatedAll = generators.map((gen) => gen());

  const filtered =
    unitFilter === 'Todas'
      ? generatedAll
      : generatedAll.filter((q) => q.unit === unitFilter);

  const pool = filtered.length > 0 ? filtered : generatedAll;

  // Balance across all 5 BNCC units when unitFilter === 'Todas'
  let ordered: RawQuestion[] = [];
  if (unitFilter === 'Todas') {
    const byUnit = new Map<MathUnit, RawQuestion[]>();
    for (const u of MATH_UNITS) {
      byUnit.set(
        u,
        shuffle(pool.filter((q) => q.unit === u))
      );
    }

    let round = 0;
    while (ordered.length < count && round < 10) {
      const unitOrder = shuffle([...MATH_UNITS]);
      for (const u of unitOrder) {
        const list = byUnit.get(u);
        if (list && list.length > 0 && ordered.length < count) {
          ordered.push(list.pop()!);
        }
      }
      round++;
    }
  } else {
    ordered = shuffle([...pool]);
  }

  // If the selected filter has fewer base items than requested race length,
  // generate fresh procedural variations so the race always has `count` questions.
  let safety = 0;
  while (ordered.length < count && safety < 40) {
    const fresh = shuffle(generators)
      .map((g) => g())
      .filter((q) => unitFilter === 'Todas' || q.unit === unitFilter);
    for (const item of fresh) {
      if (ordered.length >= count) break;
      ordered.push(item);
    }
    safety++;
  }

  return ordered
    .slice(0, count)
    .map((raw, idx) => finalizeQuestion(raw, grade, idx));
}
