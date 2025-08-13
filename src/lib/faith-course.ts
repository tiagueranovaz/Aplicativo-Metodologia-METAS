'use client';

import { type LucideIcon, Heart, Shield, Waves, Bird } from 'lucide-react';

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

export const faithCourseData: CourseModule[] = [
  {
    id: 'm1',
    title: 'Módulo 1: O Fundamento da Graça',
    description: 'Entenda o pilar central da fé cristã: a graça imerecida de Deus.',
    steps: [
      {
        id: 'fm1_s1',
        icon: Heart,
        title: 'O que é a Graça?',
        content:
          'Graça é o favor imerecido de Deus. Não é algo que conquistamos por bom comportamento ou obras, mas um presente que recebemos por meio de Cristo. É o amor de Deus em ação por nós, mesmo quando não merecemos. A graça nos alcança onde estamos e nos capacita a ser quem fomos chamados para ser. Ela não anula nosso esforço, mas o precede e o fortalece. É a base de tudo.',
        quiz: {
          question: 'A graça de Deus é baseada em:',
          options: [{ text: 'Nossos méritos e boas ações.' }, { text: 'Um presente imerecido através de Cristo.' }, { text: 'Nossa capacidade de seguir todas as regras.' }],
          correctAnswerIndex: 1,
          feedback: 'Exato! A graça é um presente, não um pagamento. Isso nos liberta da necessidade de sermos perfeitos e nos convida a um relacionamento.',
        },
      },
      {
        id: 'fm1_s2',
        icon: Shield,
        title: 'Fé: A Resposta à Graça',
        content:
          'Se a graça é o presente de Deus, a fé é a nossa mão estendida para recebê-lo. Fé não é apenas acreditar que Deus existe, mas confiar Nele. É a convicção de que Suas promessas são verdadeiras e que Seu caráter é bom. A fé não move Deus, ela nos alinha ao movimento que Ele já está fazendo. É através da fé que a graça se torna uma realidade ativa em nossas vidas.',
        quiz: {
          question: 'Qual a relação entre graça e fé?',
          options: [{ text: 'Fé gera a graça de Deus.' }, { text: 'Graça é a recompensa pela nossa fé.' }, { text: 'Fé é a nossa resposta de confiança para receber a graça.' }],
          correctAnswerIndex: 2,
          feedback: 'Perfeito! A graça vem primeiro, como uma oferta de Deus. A fé é a nossa resposta de confiança, que nos permite receber e viver nessa graça.',
        },
      },
    ],
  },
  {
    id: 'm2',
    title: 'Módulo 2: A Realidade do Perdão',
    description: 'Descubra a liberdade encontrada no perdão que recebemos e que oferecemos.',
    steps: [
      {
        id: 'fm2_s1',
        icon: Waves,
        title: 'Perdão: A Limpeza da Alma',
        content:
          'O perdão de Cristo é completo e definitivo. Quando Ele perdoa, Ele "lança nossos pecados no mar do esquecimento". Isso significa que não somos mais definidos por nossos erros passados. Aceitar esse perdão é o primeiro passo para a cura interior. Viver debaixo de culpa depois de ser perdoado é como carregar um guarda-chuva debaixo de um chuveiro de graça.',
        quiz: {
          question: 'O perdão de Cristo sobre nossos erros é:',
          options: [
            { text: 'Temporário e depende do nosso comportamento futuro.' },
            { text: 'Completo e nos liberta da condenação do passado.' },
            { text: 'Apenas para erros pequenos.' },
          ],
          correctAnswerIndex: 1,
          feedback: 'Isso mesmo! O perdão é total. Entender isso nos liberta da culpa e nos dá a segurança para seguir em frente sem o peso do passado.',
        },
      },
      {
        id: 'fm2_s2',
        icon: Bird,
        title: 'O Desafio de Perdoar',
        content:
          'Perdoar os outros não é um sentimento, é uma decisão. Não significa concordar com o que a outra pessoa fez ou apagar a dor. Significa decidir não mais carregar o peso da amargura e entregar a justiça nas mãos de Deus. Perdoar é um ato de libertação, primeiramente para nós mesmos. Ao perdoar, quebramos a corrente que nos prende à ofensa e à pessoa que nos feriu.',
        quiz: {
          question: 'Perdoar alguém significa principalmente:',
          options: [
            { text: 'Esquecer o que aconteceu e fingir que não doeu.' },
            { text: 'Libertar a si mesmo do peso da mágoa e da amargura.' },
            { text: 'Concordar que a outra pessoa estava certa.' },
          ],
          correctAnswerIndex: 1,
          feedback: 'Exatamente. O perdão é uma chave que liberta o prisioneiro, e esse prisioneiro somos nós. É uma decisão de não mais ser refém da dor.'
        }
      },
    ],
  },
];

export const allFaithCourseSteps = faithCourseData.flatMap(module => module.steps);
