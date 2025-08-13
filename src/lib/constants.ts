
'use client';

import { 
    Medal, 
    Award, 
    Star, 
    Trophy, 
    Coffee, 
    type LucideIcon, 
    ShieldQuestion, 
    Baby, 
    Bird, 
    Rocket, 
    Crown, 
    Gem,
    HeartPulse,
    Timer,
    PersonStanding,
    Podcast,
    Wind,
    Brush,
    AreaChart,
    GitBranch,
    Gift,
    Eye,
    KeyRound,
    Diamond,
    BookMarked,
    Shield,
} from 'lucide-react';

export type MicroGoal = {
  text: string;
  completed: boolean;
};

export type Goal = {
  id: string;
  target: string;
  // Deprecated, but kept for migration. Use currentMicroGoal or microGoals.
  microGoal?: string;
  
  // New structure
  microGoalType: 'single' | 'checklist';
  currentMicroGoal: string; // For 'single', it's the goal. For 'checklist', it's the current step.
  microGoals?: MicroGoal[]; // For 'checklist' type

  frequency: string;
  category: string;
  goalType: 'continuous' | 'time' | 'target';
  durationDays?: number;      // For 'time' goals
  targetUnit?: string;        // For 'target' goals
  targetValue?: number;       // For 'target' goals
  incrementValue?: number;    // For 'target' goals
  currentProgress?: number;   // For 'target' goals
  completed?: boolean;
  createdAt: string; // ISO String
};

export type GoalTemplate = {
  titulo: string;
  microMeta: string;
  categoria: string;
};

export type CheckIn = {
  date: string; // ISO string
  type: 'regular' | 'coffee';
};

export type JournalEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  content: string;
};

export type Coffee = {
  available: number;
  used: number;
};

export type Achievement = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
  requirement?: number; // Optional now
};

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'streak_3', name: 'Iniciante Consistente', description: '3 dias de sequência!', icon: Medal, requirement: 3 },
  { id: 'streak_7', name: 'Força do Hábito', description: '7 dias de sequência!', icon: Award, requirement: 7 },
  { id: 'streak_14', name: 'Foco Inabalável', description: '14 dias de sequência!', icon: Star, requirement: 14 },
  { id: 'streak_30', name: 'Mestre da Constância', description: '30 dias de sequência!', icon: Trophy, requirement: 30 },
  { id: 'coffee_saver', name: 'Sobrevivente com Café', description: 'Salvou uma sequência com um café!', icon: Coffee, requirement: 1 },
  // Protocolo Detalhes Achievements
  { id: 'details_observer', name: 'Observador de Si', description: 'Concluiu a lição "Microsinais do Corpo".', icon: HeartPulse },
  { id: 'details_executor', name: 'Executor em 5s', description: 'Concluiu a lição "A Força dos Primeiros 5 Segundos".', icon: Timer },
  { id: 'details_mirror_master', name: 'Mestre do Espelho', description: 'Concluiu a lição sobre o que a irritação revela.', icon: PersonStanding },
  { id: 'details_conscious_response', name: 'Resposta Consciente', description: 'Concluiu a lição sobre a pausa antes de falar.', icon: Wind },
  { id: 'details_order_guardian', name: 'Guardião da Ordem', description: 'Concluiu a lição sobre como o caos começa.', icon: Brush },
  { id: 'details_constant_evolution', name: 'Evolução Constante', description: 'Concluiu a lição sobre a Regra dos 1%.', icon: AreaChart },
  { id: 'details_silent_communicator', name: 'Comunicador Silencioso', description: 'Concluiu a lição sobre a força dos silêncios.', icon: Podcast },
  { id: 'details_intentional_waker', name: 'Acordador Intencional', description: 'Concluiu a lição sobre a primeira ação do dia.', icon: Timer },
  { id: 'details_mind_designer', name: 'Designer da Mente', description: 'Concluiu a lição sobre como detalhes visuais moldam o humor.', icon: Eye },
  { id: 'details_bridge_builder', name: 'Construtor de Pontes', description: 'Concluiu a lição sobre pequenas palavras.', icon: GitBranch },
  { id: 'details_presence_giver', name: 'Presenteador de Presença', description: 'Concluiu a lição sobre atenção genuína.', icon: Gift },
  { id: 'details_invisible_guardian', name: 'Guardião do Invisível', description: 'Concluiu a lição sobre a alma morar nos detalhes.', icon: KeyRound },
  { id: 'details_investor', name: 'Investidor de Si', description: 'Porque você entendeu que evoluir é sempre o melhor investimento.', icon: Award },
  // Jornada Pão Diário
  { id: 'pao_diario_completo', name: 'Discípulo Consistente', description: 'Concluiu a jornada dos 100 versículos do Pão da Vida!', icon: BookMarked },
  { id: 'tatic_executor', name: 'Executor M.E.T.A.', description: 'Concluiu o Manual do Executor e conhece os segredos da jornada.', icon: Shield },
];

export const GOAL_TYPES = [
    { value: 'continuous', label: 'Hábito Contínuo', description: 'Para cultivar hábitos sem um fim definido. Foco na sequência.' },
    { value: 'time', label: 'Meta com Prazo', description: 'Conclua a meta realizando check-ins por um período determinado.' },
    { value: 'target', label: 'Meta com Alvo', description: 'Acumule um total de unidades para concluir a meta.' },
];

export type PremiumStatus = {
    active: boolean;
    expires: Date | null;
    plan: string | null;
};

export const FREE_GOAL_LIMIT = 1;
export const PREMIUM_CHALLENGE_DAYS = 30;

export const FREE_USER_COFFEES_AVAILABLE = 2;
export const PREMIUM_USER_COFFEES_AVAILABLE = 5;


export const FREQUENCY_OPTIONS = [
  { value: 'daily', label: 'Diariamente', pro: false },
  { value: 'alternate', label: 'Em dias alternados', pro: true },
  { value: 'weekdays', label: 'Dias de semana', pro: true },
  { value: 'weekends', label: 'Fins de semana', pro: true },
];

const TOAST_MESSAGES = {
    check_in: [
        { description: '✅ Check-in feito! Cada passo conta. Continue firme!' },
        { description: '🔥 Você está construindo o hábito. Mantenha a chama acesa!' },
        { description: '🎯 Mais um avanço rumo à sua meta. Parabéns!' },
        { description: '🧠 Constância é poder. Você dominou o dia!' },
        { description: '🚀 Um pequeno check-in, um grande progresso.' },
    ],
    streak: {
        streak_3: { title: '🏆 Nova Conquista!', description: 'Incrível! Você já é um(a) Iniciante Consistente.' },
        streak_7: { title: '🏆 Nova Conquista!', description: 'Força do Hábito ativada! Uma semana de constância!' },
        streak_14: { title: '🏆 Nova Conquista!', description: 'Foco Inabalável! Duas semanas sem falhar!' },
        streak_30: { title: '🏆 Nova Conquista!', description: 'Mestre da Constância! Você desbloqueou o Premium com esforço!' },
        coffee_saver: { title: '🏆 Nova Conquista!', description: 'Sobrevivente com Café! Às vezes, uma pausa é tudo o que precisamos.' },
        details_observer: { title: '🏆 Nova Conquista!', description: 'Observador de Si! Você aprendeu a ouvir os sinais do seu corpo.' },
        details_executor: { title: '🏆 Nova Conquista!', description: 'Executor em 5s! A procrastinação perdeu força.' },
        details_mirror_master: { title: '🏆 Nova Conquista!', description: 'Mestre do Espelho! Você aprendeu a transformar irritação em autoconhecimento.' },
        details_conscious_response: { title: '🏆 Nova Conquista!', description: 'Resposta Consciente! Você domina a pausa que transforma tudo.' },
        details_order_guardian: { title: '🏆 Nova Conquista!', description: 'Guardião da Ordem! Você sabe que o caos começa nos detalhes.' },
        details_constant_evolution: { title: '🏆 Nova Conquista!', description: 'Evolução Constante! Você entendeu o poder de 1%.' },
        details_silent_communicator: { title: '🏆 Nova Conquista!', description: 'Comunicador Silencioso! Você aprendeu a força do silêncio.' },
        details_intentional_waker: { title: '🏆 Nova Conquista!', description: 'Acordador Intencional! Você domina o início do seu dia.' },
        details_mind_designer: { title: '🏆 Nova Conquista!', description: 'Designer da Mente! Você sabe que o ambiente molda seu humor.' },
        details_bridge_builder: { title: '🏆 Nova Conquista!', description: 'Construtor de Pontes! Você usa pequenas palavras para grandes conexões.' },
        details_presence_giver: { title: '🏆 Nova Conquista!', description: 'Presenteador de Presença! Você sabe que atenção é um presente raro.' },
        details_invisible_guardian: { title: '🏆 Nova Conquista!', description: 'Guardião do Invisível! Você entendeu que a alma mora nos detalhes.' },
        details_investor: { title: '🏆 Nova Conquista!', description: 'Investidor de Si! Você completou o Protocolo e se tornou maior.' },
        pao_diario_completo: { title: '🏆 Nova Conquista!', description: 'Discípulo Consistente! Você completou a jornada dos 100 Pães da Vida.' },
        tatic_executor: { title: '🏆 Nova Conquista!', description: 'Executor M.E.T.A.! Você agora conhece os segredos da jornada.' },
    },
    goal_completed: { title: '🎉 Meta Concluída!', description: 'Parabéns! Você alcançou seu objetivo. +50 pontos para você!' },
    micro_goal_set: { description: '🎉 Micro Meta definida! Cada passo te aproxima do seu grande objetivo.' },
    new_goal: { title: '📌 Meta registrada!', description: 'Agora é transformar plano em prática.' },
    used_coffee: { title: '☕ Sequência Salva!', description: 'Você usou um café para manter a consistência. Ótima estratégia!' },
};

export function getMotivationalToast(type: keyof typeof TOAST_MESSAGES, detail?: string) {
    if (type === 'check_in') {
        return TOAST_MESSAGES.check_in[Math.floor(Math.random() * TOAST_MESSAGES.check_in.length)];
    }
    if (type === 'streak' && detail && detail in TOAST_MESSAGES.streak) {
        return TOAST_MESSAGES.streak[detail as keyof typeof TOAST_MESSAGES.streak];
    }
    if (type === 'goal_completed') {
        return TOAST_MESSAGES.goal_completed;
    }
    return TOAST_MESSAGES[type as 'micro_goal_set' | 'new_goal' | 'used_coffee'] || {};
}


export const GOAL_TEMPLATES: GoalTemplate[] = [
  {
    "titulo": "Ler a Bíblia toda em 1 ano",
    "microMeta": "Ler 1 capítulo por dia",
    "categoria": "Espiritual"
  },
  {
    "titulo": "Orar com mais constância",
    "microMeta": "Separar 5 minutos diários para oração",
    "categoria": "Espiritual"
  },
  {
    "titulo": "Melhorar minha saúde mental",
    "microMeta": "Registrar meu humor diariamente no app",
    "categoria": "Saúde"
  },
  {
    "titulo": "Beber mais água",
    "microMeta": "Beber 2 copos de água antes de cada refeição",
    "categoria": "Saúde"
  },
  {
    "titulo": "Desenvolver o hábito da leitura",
    "microMeta": "Ler 5 páginas por dia",
    "categoria": "Estudos"
  },
  {
    "titulo": "Organizar minhas finanças",
    "microMeta": "Anotar todas as despesas do dia",
    "categoria": "Finanças"
  },
  {
    "titulo": "Criar conteúdo regularmente",
    "microMeta": "Postar 1 conteúdo por dia nas redes sociais",
    "categoria": "Produtividade"
  },
  {
    "titulo": "Fortalecer minha fé",
    "microMeta": "Ouvir uma música gospel por dia com foco total",
    "categoria": "Espiritual"
  },
  {
    "titulo": "Melhorar meu condicionamento físico",
    "microMeta": "Fazer 15 minutos de caminhada por dia",
    "categoria": "Saúde"
  },
  {
    "titulo": "Economizar para uma viagem",
    "microMeta": "Guardar R$5 por dia em um cofre ou app",
    "categoria": "Finanças"
  },
  {
    "titulo": "Desenvolver autoconhecimento",
    "microMeta": "Escrever 1 reflexão no modo 'Reflexão' do app",
    "categoria": "Emocional"
  },
  {
    "titulo": "Aumentar minha produtividade",
    "microMeta": "Elencar 1 tarefa principal por dia e executá-la",
    "categoria": "Produtividade"
  },
  {
    "titulo": "Dormir melhor",
    "microMeta": "Evitar celular 30 minutos antes de dormir",
    "categoria": "Saúde"
  },
  {
    "titulo": "Melhorar o relacionamento familiar",
    "microMeta": "Fazer 1 elogio sincero a alguém da família",
    "categoria": "Relacionamentos"
  },
  {
    "titulo": "Estudar para concurso",
    "microMeta": "Estudar 1 bloco de 30 minutos por dia",
    "categoria": "Estudos"
  },
  {
    "titulo": "Cultivar gratidão",
    "microMeta": "Anotar 1 motivo para agradecer no final do dia",
    "categoria": "Emocional"
  },
  {
    "titulo": "Melhorar postura corporal",
    "microMeta": "Ficar 10 minutos com a postura ereta consciente",
    "categoria": "Saúde"
  },
  {
    "titulo": "Criar uma rotina matinal",
    "microMeta": "Acordar e tomar 1 copo de água antes do celular",
    "categoria": "Produtividade"
  },
  {
    "titulo": "Diminuir consumo de açúcar",
    "microMeta": "Trocar 1 doce por uma fruta por dia",
    "categoria": "Saúde"
  },
  {
    "titulo": "Fortalecer minha disciplina",
    "microMeta": "Cumprir 1 micro meta por dia sem falhar",
    "categoria": "Pessoal"
  },
  {
    "titulo": "Aprender um novo idioma",
    "microMeta": "Praticar 10 minutos por dia com app ou vídeo",
    "categoria": "Estudos"
  },
  {
    "titulo": "Desenvolver meu projeto pessoal",
    "microMeta": "Avançar 1 tarefa por dia no projeto",
    "categoria": "Produtividade"
  },
  {
    "titulo": "Desconectar das redes sociais",
    "microMeta": "Ficar 1h por dia sem usar redes sociais",
    "categoria": "Emocional"
  },
  {
    "titulo": "Melhorar autoestima",
    "microMeta": "Fazer 1 afirmação positiva sobre mim mesmo",
    "categoria": "Pessoal"
  },
  {
    "titulo": "Cuidar da alimentação",
    "microMeta": "Adicionar 1 vegetal em uma refeição por dia",
    "categoria": "Saúde"
  },
  {
    "titulo": "Escrever um livro",
    "microMeta": "Escrever 100 palavras por dia",
    "categoria": "Criatividade"
  },
  {
    "titulo": "Reduzir estresse",
    "microMeta": "Fazer 5 minutos de respiração consciente",
    "categoria": "Saúde"
  },
  {
    "titulo": "Estudar a vida de Jesus",
    "microMeta": "Ler 1 capítulo dos Evangelhos por dia",
    "categoria": "Espiritual"
  },
  {
    "titulo": "Evangelizar de forma leve",
    "microMeta": "Compartilhar 1 versículo por dia nas redes",
    "categoria": "Espiritual"
  },
  {
    "titulo": "Melhorar foco e concentração",
    "microMeta": "Evitar multitarefas por 1 hora por dia",
    "categoria": "Produtividade"
  }
];

export const CATEGORIES = [
  "Espiritual",
  "Saúde",
  "Estudos",
  "Finanças",
  "Produtividade",
  "Emocional",
  "Relacionamentos",
  "Pessoal",
  "Criatividade",
  "Profissional",
].sort();

// Ranking
export type LeaderboardEntry = {
  userId: string;
  nickname: string;
  points: number;
  rank?: number; // Optional rank for displaying user outside top list
};

export type Division = {
    name: string;
    minPoints: number;
    icon: LucideIcon;
    color: string;
}

export const DIVISIONS: Division[] = [
    { name: "Não ranqueado", minPoints: -1, icon: ShieldQuestion, color: "text-slate-400" },
    { name: "Liga do Despertar", minPoints: 0, icon: Baby, color: "text-gray-500" },
    { name: "Liga da Constância", minPoints: 100, icon: Bird, color: "text-cyan-500" },
    { name: "Liga do Propósito", minPoints: 500, icon: Rocket, color: "text-blue-500" },
    { name: "Liga dos Visionários", minPoints: 1000, icon: Crown, color: "text-amber-500" },
    { name: "Liga dos Inquebráveis", minPoints: 2500, icon: Gem, color: "text-violet-500" },
];

export const getDivisionByPoints = (points: number): Division => {
    return [...DIVISIONS].reverse().find(d => points >= d.minPoints) || DIVISIONS[0];
}

// User-specific data structures
export type CourseProgress = {
  completedSteps: string[];
}

export type Progress = {
    completedLessons: string[];
}

export type DailyBreadProgress = {
  readVerses: number[];
};

export type WeeklyBonus = {
  weekId: string; // e.g., "2024-30" for week 30 of 2024
  consecutiveDays: number;
  lastCheckIn: string; // ISO date string
  completedDays: number[];
};

export const DAILY_BONUS_POINTS = [10, 15, 20, 25, 30, 35, 40]; // Bonus for Day 1, 2, 3... 7
export type ProductId = 'course_meta' | 'course_faith' | 'protocol_details' | 'devotional_52_weeks';
