
'use client';

import { 
  type LucideIcon, 
  Aperture, 
  Fingerprint, 
  Handshake, 
  Glasses, 
  KeyRound, 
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
} from 'lucide-react';

export type JourneyStepContent = {
  icon: LucideIcon;
  title: string;
  text: string;
  example: string;
  reflection: string;
};

export const introductoryJourneySteps: JourneyStepContent[] = [
  {
    icon: Aperture,
    title: 'Etapa 1 – O Início Invisível',
    text: 'O universo nasceu de um ponto menor que a ponta de um alfinete. Uma árvore gigante começa com uma semente. E uma mudança de vida começa com o mais tímido passo.',
    example: 'No app, você ganha 1 ponto por escrever como está se sentindo. Parece pouco? Mas 1 ponto por dia se torna 365 em um ano. O poder está no acúmulo silencioso.',
    reflection: 'Qual foi o menor passo que você deu e que te trouxe longe?',
  },
  {
    icon: Fingerprint,
    title: 'Etapa 2 – O Código das Coisas Pequenas',
    text: 'O botão certo na posição errada atrasa o foguete. A vírgula errada muda a sentença. Na sua vida, o que parece pequeno pode ter efeito dominó.',
    example: 'Você já notou que o aplicativo muda de cor quando você muda o tema? Pode parecer estética... mas afeta sua motivação sem você perceber.',
    reflection: 'Que pequeno detalhe tem te atrapalhado… ou te ajudado?',
  },
  {
    icon: Handshake,
    title: 'Etapa 3 – O Gesto que Muda Tudo',
    text: 'Prestar atenção nos detalhes é prestar atenção no outro. É lembrar o nome, a data, o tom de voz. É perceber a tristeza no olhar e a alegria disfarçada.',
    example: 'O aplicativo tem frases, medalhas e efeitos pensados para que você sinta que alguém se importa com o seu progresso. Porque se importa.',
    reflection: 'Você tem enxergado os detalhes de quem caminha ao seu lado?',
  },
  {
    icon: Glasses,
    title: 'Etapa 4 – A Arte do Olhar Calmo',
    text: 'Você já andou tão rápido que nem viu a paisagem? Ou viveu tão correndo que não lembrou do cheiro do café? O olhar atento nasce da mente que desacelera.',
    example: 'Ao acessar a tela inicial, repare: o app não te empurra. Ele te convida. Ele sugere, não exige. Isso também é um detalhe que muda a relação.',
    reflection: 'Qual detalhe da sua rotina você deixou de perceber ultimamente?',
  },
  {
    icon: KeyRound,
    title: 'Etapa 5 – O Olho Que Cria Sentido',
    text: 'Os detalhes constroem a história. Quem ignora o detalhe, perde o enredo. A vida fala em sussurros. Os detalhes são as legendas.',
    example: 'O “modo Esmeralda escuro” talvez tenha sido um acaso… ou um presente escondido. No fundo, é a vida dizendo: "tem mais se você olhar com carinho".',
    reflection: 'Qual detalhe, se você valorizasse mais, mudaria a forma como você vive?',
  },
];

// Estrutura para o Protocolo Completo

export type QuizOption = {
  text: string;
};

export type ProtocolLesson = {
  id: string;
  block: 'Autoconhecimento' | 'Ambientais' | 'Relações' | 'Processo' | 'Filosóficos';
  title: string;
  icon: LucideIcon;
  description: string;
  achievementId: string;
  quiz: {
    questions: {
      question: string;
      options: QuizOption[];
      correctAnswerIndex: number;
    }[];
  };
};

export const protocolLessons: ProtocolLesson[] = [
  // Bloco 1: Autoconhecimento
  {
    id: 'lesson_1',
    block: 'Autoconhecimento',
    title: 'Microsinais do Corpo',
    icon: HeartPulse,
    achievementId: 'details_observer',
    description: 'Seu corpo fala o tempo todo. Às vezes, ele sussurra através de um bocejo fora de hora, uma tensão nos ombros, uma respiração mais curta. Aprender a ouvir esses microsinais é como instalar um alarme interno contra o colapso físico e emocional. Nesta lição, você vai desenvolver o hábito de perceber pequenos desconfortos antes que se transformem em crises. A atenção aos detalhes do próprio corpo é um dos superpoderes de quem quer ir longe sem se perder no caminho.',
    quiz: {
      questions: [
        { question: 'O que são "microsinais do corpo"?', options: [{text: 'Sintomas de doenças graves'}, {text: 'Pequenos avisos físicos e emocionais que indicam necessidade de atenção'}, {text: 'Sensações causadas por alimentação ruim'}], correctAnswerIndex: 1 },
        { question: 'Qual é a melhor atitude ao identificar um microsinal?', options: [{text: 'Ignorar e continuar o dia normalmente'}, {text: 'Se automedicar imediatamente'}, {text: 'Parar, observar e traçar uma micro meta de autocuidado'}], correctAnswerIndex: 2 }
      ]
    }
  },
  {
    id: 'lesson_2',
    block: 'Autoconhecimento',
    title: 'A Força dos Primeiros 5 Segundos',
    icon: Timer,
    achievementId: 'details_executor',
    description: 'Pesquisas mostram que os primeiros 5 segundos após um pensamento são decisivos para a ação ou a procrastinação. É nesse curto espaço de tempo que nascem os grandes "sim" e "não" da vida. Perceber esse detalhe temporal — e agir dentro dele — pode transformar sua rotina. Seja para levantar da cama, iniciar um projeto ou dar um passo de fé, a decisão começa com a consciência desse pequeno intervalo. Nesta lição, você aprenderá como tornar esse detalhe uma alavanca de ação.',
    quiz: {
      questions: [
        { question: 'O que acontece nos primeiros 5 segundos após um pensamento?', options: [{text: 'O cérebro entra em estado de repouso'}, {text: 'A mente decide se irá agir ou postergar'}, {text: 'Não há impacto, é um tempo neutro'}], correctAnswerIndex: 1 },
        { question: 'Qual estratégia é mais eficaz para vencer a procrastinação nesses 5 segundos?', options: [{text: 'Pensar mais sobre o assunto'}, {text: 'Se distrair com redes sociais'}, {text: 'Contar de 5 até 1 e agir imediatamente'}], correctAnswerIndex: 2 }
      ]
    }
  },
   {
    id: 'lesson_3',
    block: 'Autoconhecimento',
    title: 'O Detalhe que Te Irrita Mostra Onde Você Precisa Crescer',
    icon: PersonStanding,
    achievementId: 'details_mirror_master',
    description: 'Aquele incômodo repetitivo, aquela crítica que mexe com você, aquele detalhe “bobo” que te tira do sério… Muitas vezes, não é o outro. É você. O que te incomoda nos outros ou nas situações revela uma brecha emocional ou uma área da sua personalidade que está pedindo evolução. Perceber isso é amadurecer.',
    quiz: {
      questions: [
        { question: 'O que os incômodos geralmente revelam?', options: [{text: 'A culpa do outro'}, {text: 'Um defeito oculto nosso'}, {text: 'Nada relevante'}], correctAnswerIndex: 1 },
        { question: 'O que devo fazer ao me irritar com um pequeno detalhe?', options: [{text: 'Reagir de imediato'}, {text: 'Ignorar completamente'}, {text: 'Observar e refletir sobre o que aquilo me revela'}], correctAnswerIndex: 2 }
      ]
    }
  },
  // Bloco 2: Ambientais
  {
    id: 'lesson_4',
    block: 'Ambientais',
    title: 'Os Segundos que Você Respira Antes de Falar',
    icon: Wind,
    achievementId: 'details_conscious_response',
    description: 'No impulso de responder, julgar, retrucar ou gritar, há um detalhe decisivo: uma pausa. Respirar por 2 segundos antes de falar pode salvar relacionamentos, evitar conflitos e transformar reações em respostas. Quem domina esse detalhe, domina a si mesmo.',
    quiz: {
      questions: [
        { question: 'O que a respiração antes de responder representa?', options: [{text: 'Fraqueza'}, {text: 'Controle emocional'}, {text: 'Lerdeza mental'}], correctAnswerIndex: 1 },
        { question: 'Respirar antes de falar pode:', options: [{text: 'Aumentar conflitos'}, {text: 'Diminuir sua credibilidade'}, {text: 'Evitar danos desnecessários'}], correctAnswerIndex: 2 }
      ]
    }
  },
   {
    id: 'lesson_5',
    block: 'Ambientais',
    title: 'O Caos Começa no Detalhe que Você Ignora',
    icon: Brush,
    achievementId: 'details_order_guardian',
    description: 'Um prato fora do lugar. Um e-mail não respondido. Uma meta deixada para depois. O caos raramente começa com algo grande — mas com um detalhe ignorado. Aprenda a perceber os pequenos alertas. O hábito de corrigir o pequeno evita o colapso do grande.',
    quiz: {
      questions: [
        { question: 'O que inicia o caos, geralmente?', options: [{text: 'Tragédias grandes'}, {text: 'Detalhes descontrolados e ignorados'}, {text: 'A rotina'}], correctAnswerIndex: 1 },
        { question: 'Qual comportamento previne grandes problemas?', options: [{text: 'Ignorar os pequenos erros'}, {text: 'Supervisionar apenas o fim'}, {text: 'Corrigir os detalhes assim que surgem'}], correctAnswerIndex: 2 }
      ]
    }
  },
  // Bloco 3: Relações
  {
    id: 'lesson_7',
    block: 'Relações',
    title: 'A Força dos Silêncios',
    icon: Podcast,
    achievementId: 'details_silent_communicator',
    description: 'Nem toda resposta é em palavras. Às vezes, o silêncio é um grito de sabedoria. Perceber o silêncio dos outros — e o seu próprio — é uma forma refinada de leitura emocional. Quem domina o silêncio, comunica com poder.',
    quiz: {
      questions: [
        { question: 'O silêncio pode indicar:', options: [{text: 'Falta de opinião'}, {text: 'Um estado emocional ou mensagem importante'}, {text: 'Fraqueza'}], correctAnswerIndex: 1 },
        { question: 'O que pode ser mais poderoso que uma palavra?', options: [{text: 'Um grito'}, {text: 'O silêncio consciente'}, {text: 'A ausência'}], correctAnswerIndex: 1 }
      ]
    }
  },
   {
    id: 'lesson_10',
    block: 'Relações',
    title: 'Pequenas Palavras Constroem (ou Destroem) Relacionamentos',
    icon: GitBranch,
    achievementId: 'details_bridge_builder',
    description: '“Obrigado.” “Desculpa.” “Perdão.” São detalhes de vocabulário — mas gigantes em impacto. Relacionamentos fortes são construídos sobre essas palavras simples e esquecidas. Use-as como tijolos diários.',
    quiz: {
      questions: [
        { question: 'Palavras como “obrigado” e “perdão” são:', options: [{text: 'Formas de parecer fraco'}, {text: 'Inúteis na vida moderna'}, {text: 'Essenciais para a saúde dos vínculos'}], correctAnswerIndex: 2 },
        { question: 'O que sustenta os relacionamentos?', options: [{text: 'Conquistas grandiosas'}, {text: 'Pequenos gestos e palavras diárias'}, {text: 'Conversas longas'}], correctAnswerIndex: 1 }
      ]
    }
  },
  {
    id: 'lesson_11',
    block: 'Relações',
    title: 'Atenção Genuína é um Presente Raro',
    icon: Gift,
    achievementId: 'details_presence_giver',
    description: 'Olhar nos olhos. Escutar de verdade. Estar inteiro numa conversa. Esses são detalhes que viraram luxo. Mas quem pratica isso, transforma conversas comuns em encontros memoráveis. Dê atenção como quem dá um presente.',
    quiz: {
      questions: [
        { question: 'O que a atenção verdadeira representa hoje?', options: [{text: 'Algo ultrapassado'}, {text: 'Um diferencial valioso'}, {text: 'Perda de tempo'}], correctAnswerIndex: 1 },
        { question: 'O que acontece ao dar atenção plena?', options: [{text: 'A conexão se aprofunda'}, {text: 'A conversa se prolonga demais'}, {text: 'Nada muda'}], correctAnswerIndex: 0 }
      ]
    }
  },
  // Bloco 4: Processo
  {
    id: 'lesson_6',
    block: 'Processo',
    title: 'A Regra dos 1%',
    icon: AreaChart,
    achievementId: 'details_constant_evolution',
    description: 'Melhore 1% por dia. É um detalhe pequeno, quase invisível. Mas, ao final de 1 ano, você estará 37 vezes melhor. Detalhes acumulados fazem revoluções. Comece pequeno, permaneça constante.',
    quiz: {
      questions: [
        { question: 'Quanto representa 1% de melhora ao dia em um ano?', options: [{text: 'Nada perceptível'}, {text: 'Uma leve melhora'}, {text: 'Quase 38 vezes melhor'}], correctAnswerIndex: 2 },
        { question: 'A constância com detalhes mínimos gera:', options: [{text: 'Estagnação'}, {text: 'Transformação exponencial'}, {text: 'Apenas boas intenções'}], correctAnswerIndex: 1 }
      ]
    }
  },
   {
    id: 'lesson_8',
    block: 'Processo',
    title: 'A Primeira Ação do Dia Decide as Outras',
    icon: Timer,
    achievementId: 'details_intentional_waker',
    description: 'Ao acordar, seu cérebro busca padrões. Se a primeira ação do dia for intencional, ela define o ritmo, o foco e a motivação. Se for aleatória (celular, redes sociais, desânimo), o dia tende a seguir perdido. Quem cuida dos primeiros 5 minutos, cuida do dia inteiro.',
    quiz: {
      questions: [
        { question: 'O que a primeira ação do dia afeta?', options: [{text: 'Nada, o dia ainda está começando'}, {text: 'Todo o padrão de decisões do dia'}, {text: 'Apenas a manhã'}], correctAnswerIndex: 1 },
        { question: 'O que é melhor fazer assim que acordar?', options: [{text: 'Checar redes sociais'}, {text: 'Ativar um hábito consciente'}, {text: 'Voltar a dormir'}], correctAnswerIndex: 1 }
      ]
    }
  },
  // Bloco 5: Filosóficos
  {
    id: 'lesson_9',
    block: 'Filosóficos',
    title: 'Detalhes Visuais Moldam seu Humor',
    icon: Eye,
    achievementId: 'details_mind_designer',
    description: 'Ambientes, cores, ícones, texturas. O que te cerca afeta seu cérebro — mesmo sem você perceber. Aplicativos, roupas, sua casa… o visual ao redor cria seu estado mental. Domine os detalhes do que vê, e você dominará também o seu interior.',
    quiz: {
      questions: [
        { question: 'O que os estímulos visuais provocam?', options: [{text: 'Apenas reações estéticas'}, {text: 'Mudanças químicas reais no cérebro'}, {text: 'Nenhum efeito'}], correctAnswerIndex: 1 },
        { question: 'Qual atitude ajuda no equilíbrio emocional?', options: [{text: 'Viver em ambientes desorganizados'}, {text: 'Escolher com intenção o que ver'}, {text: 'Evitar mudanças visuais'}], correctAnswerIndex: 1 }
      ]
    }
  },
  {
    id: 'lesson_12',
    block: 'Filosóficos',
    title: 'A Alma Mora nos Detalhes',
    icon: KeyRound,
    achievementId: 'details_invisible_guardian',
    description: 'Uma vírgula, um olhar, um gesto. Deus age no oculto, no imperceptível, no que quase ninguém vê. As maiores revelações espirituais e pessoais vêm em forma de detalhes. Quem ama os detalhes, honra a vida.',
    quiz: {
      questions: [
        { question: 'Onde mora o propósito profundo da vida?', options: [{text: 'Em grandes eventos'}, {text: 'Em coisas que custam caro'}, {text: 'Nos pequenos detalhes'}], correctAnswerIndex: 2 },
        { question: 'Qual é o maior sinal de maturidade espiritual e emocional?', options: [{text: 'Realizações públicas'}, {text: 'Conquista de títulos'}, {text: 'Atenção constante ao que é pequeno e sutil'}], correctAnswerIndex: 2 }
      ]
    }
  }
];

export const allProtocolLessons = protocolLessons.sort((a, b) => parseInt(a.id.split('_')[1]) - parseInt(b.id.split('_')[1]));

export const protocolBlocks = [ 'Autoconhecimento', 'Ambientais', 'Relações', 'Processo', 'Filosóficos' ];
