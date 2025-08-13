'use client';

import { type LucideIcon, FileText, Target, HeartHandshake, CheckCircle } from 'lucide-react';

export type QuizOption = {
  text: string;
};

export type CourseStep = {
  id: string;
  title: string;
  icon: LucideIcon;
  content: string;
  quiz: {
    question: string;
    options: QuizOption[];
    correctAnswerIndex: number;
    feedback: string;
  };
};

export type CourseModule = {
  id: string;
  title: string;
  description: string;
  steps: CourseStep[];
};

export const courseData: CourseModule[] = [
  {
    id: 'm1',
    title: 'Módulo 1: A Filosofia M.E.T.A.',
    description: 'Entenda por que a constância em pequenos passos supera a busca por grandes saltos.',
    steps: [
      {
        id: 'm1_s1',
        icon: FileText,
        title: 'O Problema da Motivação',
        content:
          'A maioria das pessoas falha em seus objetivos porque depende da motivação. A motivação é um sentimento, e sentimentos são inconstantes. Em um dia você está animado, no outro, cansado. A Metodologia M.E.T.A. não se baseia em motivação, mas em disciplina e propósito. O objetivo não é *sentir vontade* de fazer, mas *fazer mesmo sem vontade*, porque o seu propósito é maior que o seu desânimo momentâneo.',
        quiz: {
          question: 'Qual é o maior inimigo de um grande objetivo, segundo a filosofia M.E.T.A?',
          options: [{ text: 'Falta de tempo' }, { text: 'Depender da motivação' }, { text: 'Metas muito difíceis' }],
          correctAnswerIndex: 1,
          feedback: 'Exato! A motivação vem e vai. A disciplina, construída com pequenos hábitos, permanece e te leva ao seu destino.',
        },
      },
      {
        id: 'm1_s2',
        icon: Target,
        title: 'Alvos Altos, Passos Ridiculamente Fáceis',
        content:
          'O segredo é ter um "Alvo Estupidamente Alto" (ex: "ser fluente em inglês") e quebrá-lo em "Micro Etapas Táticas de Alcance" que são ridiculamente fáceis (ex: "abrir o app de idiomas por 1 minuto"). Ao focar em concluir a micro etapa, que é fácil e rápida, você elimina a resistência para começar. A soma desses pequenos passos diários torna o alvo alto inevitável.',
        quiz: {
          question: 'Uma micro meta eficaz deve ser:',
          options: [{ text: 'Desafiadora e complexa' }, { text: 'Ambiciosa e grandiosa' }, { text: 'Ridiculamente fácil de executar' }],
          correctAnswerIndex: 2,
          feedback: 'Perfeito! A micro meta precisa ser tão fácil que seja quase impossível não fazê-la. Isso vence a procrastinação e constrói o hábito.',
        },
      },
    ],
  },
  {
    id: 'm2',
    title: 'Módulo 2: A Prática da Constância',
    description: 'Aprenda a criar e gerenciar suas metas no aplicativo para um crescimento contínuo.',
    steps: [
      {
        id: 'm2_s1',
        icon: CheckCircle,
        title: 'O Poder do Check-in Diário',
        content:
          'Cada check-in no aplicativo é mais do que marcar uma tarefa. É uma declaração para si mesmo de que você está comprometido com seu alvo. Cada check-in gera pontos e constrói sua "sequência" (streak). Ver a sequência crescendo é um poderoso reforço positivo que te ajuda a não querer "quebrar a corrente".',
        quiz: {
          question: 'O que o ato de fazer o check-in representa?',
          options: [
            { text: 'Apenas uma tarefa concluída' },
            { text: 'Um compromisso renovado com seu alvo' },
            { text: 'Uma forma de competir com outros' },
          ],
          correctAnswerIndex: 1,
          feedback: 'Isso mesmo! O check-in é o seu ato diário de compromisso. É a prova de que você está na jornada, um passo de cada vez.',
        },
      },
      {
        id: 'm2_s2',
        icon: HeartHandshake,
        title: 'O Café: Sua Rede de Segurança',
        content:
          'Haverá dias difíceis. Dias em que você simplesmente não consegue dar nem o menor passo. Para esses dias, existe o "Café". Usar um café permite que você "salve" sua sequência, registrando um check-in sem precisar executar a tarefa. É um ato de autocompaixão, reconhecendo que o descanso também faz parte da jornada, e que o importante é não abandonar o propósito.',
        quiz: {
          question: 'Quando você deve usar um "Café"?',
          options: [
            { text: 'Sempre que sentir preguiça' },
            { text: 'Em dias genuinamente difíceis para não quebrar a sequência' },
            { text: 'Para avançar mais rápido na meta' },
          ],
          correctAnswerIndex: 1,
          feedback: 'Exatamente. O café é uma ferramenta de misericórdia para momentos de real dificuldade, garantindo que um dia ruim não destrua todo o seu progresso.'
        }
      },
    ],
  },
  {
    id: 'm3',
    title: 'Módulo 3: Mentalidade e Recompensa',
    description: 'Fortaleça sua mente e celebre suas conquistas para uma jornada de longo prazo.',
    steps: [
      {
        id: 'm3_s1',
        icon: Target,
        title: 'Definindo a Próxima Micro Meta',
        content:
          'Após cada check-in, você será convidado a definir a próxima micro meta. Este é um momento estratégico. Se você está se sentindo bem, pode aumentar um pouco o desafio (ex: "ler 1 parágrafo" em vez de "abrir o livro"). Se está em um dia ruim, como indicado pelo seu "Termômetro de Humor", o app pode sugerir uma meta ainda mais fácil. A chave é ajustar o passo ao seu momento, garantindo a continuidade.',
        quiz: {
          question: 'Como você deve definir sua próxima micro meta?',
          options: [
            { text: 'Sempre tornando-a mais difícil' },
            { text: 'Ajustando o nível de dificuldade ao seu momento atual' },
            { text: 'Mantendo sempre a mesma meta fácil' },
          ],
          correctAnswerIndex: 1,
          feedback: 'Perfeito! A flexibilidade é essencial. O importante é adaptar o passo para garantir que você continue caminhando, não importa a velocidade.'
        }
      }
    ]
  }
];

export const allCourseSteps = courseData.flatMap(module => module.steps);
