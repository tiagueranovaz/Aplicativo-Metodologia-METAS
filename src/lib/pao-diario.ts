'use client';

export type DailyBreadVerse = {
  id: number;
  block: number;
  ref: string;
  text: string;
  comment: string;
};

export type DailyBreadBlock = {
  id: number;
  title: string;
};

export const DAILY_BREAD_BLOCKS: DailyBreadBlock[] = [
    { id: 1, title: 'O Chamado: Existe Alguém Procurando por Você' },
    { id: 2, title: 'O Problema: A Condição Humana e a Necessidade de Resgate' },
    { id: 3, title: 'A Promessa: Deus Prepara um Plano de Redenção' },
    { id: 4, title: 'A Resposta: Quem é Jesus e o Que Ele Veio Fazer' },
    { id: 5, title: 'O Sacrifício: O Significado da Cruz' },
    { id: 6, title: 'O Convite: Fé, Arrependimento e a Decisão' },
    { id: 7, title: 'A Transformação: Sua Nova Identidade em Cristo' },
    { id: 8, title: 'A Jornada: Vivendo com a Ajuda do Espírito Santo' },
    { id: 9, title: 'A Prática: Como Viver a Nova Vida no Dia a Dia' },
    { id: 10, title: 'A Esperança: A Vitória Final e a Eternidade' },
];

export const DAILY_BREAD_VERSES: DailyBreadVerse[] = [
  // Bloco 1: O Chamado
  { id: 1, block: 1, ref: 'Isaías 55:6', text: 'Busquem o Senhor enquanto é possível achá-lo; clamem por ele enquanto está perto.', comment: 'Você foi chamado antes mesmo de perceber. Essa busca já começou.' },
  { id: 2, block: 1, ref: 'Jeremias 33:3', text: 'Clame a mim e eu responderei, e direi a você coisas grandiosas e insondáveis que você não conhece.', comment: 'Há respostas esperando por você.' },
  { id: 3, block: 1, ref: 'Apocalipse 3:20', text: 'Eis que estou à porta e bato. Se alguém ouvir a minha voz e abrir a porta, entrarei e cearei com ele, e ele comigo.', comment: 'Jesus não força a entrada. Ele bate — e espera por você.' },
  { id: 4, block: 1, ref: 'Salmos 34:4', text: 'Busquei o Senhor, e ele me respondeu; livrou-me de todos os meus temores.', comment: 'Ele ouve. Sempre ouviu.' },
  { id: 5, block: 1, ref: 'João 6:37', text: 'Todo aquele que o Pai me der virá a mim, e quem vier a mim eu jamais rejeitarei.', comment: 'Você nunca será rejeitado por Ele.' },
  { id: 6, block: 1, ref: 'Salmos 139:1-2', text: 'Senhor, tu me sondas e me conheces. Sabes quando me sento e quando me levanto; de longe percebes os meus pensamentos.', comment: 'Deus te conhece melhor do que você mesmo.' },
  { id: 7, block: 1, ref: 'Isaías 49:16', text: 'Eis que nas palmas das minhas mãos te gravei; os teus muros estão continuamente diante de mim.', comment: 'Você está nas mãos de Deus — literalmente.' },
  { id: 8, block: 1, ref: 'Salmos 23:1', text: 'O Senhor é o meu pastor; nada me faltará.', comment: 'Você não está sozinho nessa jornada.' },
  { id: 9, block: 1, ref: 'João 10:3-4', text: 'O porteiro abre-lhe a porta, e as ovelhas ouvem a sua voz. Ele chama as suas ovelhas pelo nome e as leva para fora.', comment: 'Ele te chama pelo nome. Ele sabe quem você é.' },
  { id: 10, block: 1, ref: 'Mateus 11:28', text: 'Venham a mim todos os que estão cansados e sobrecarregados, e eu lhes darei descanso.', comment: 'Ele oferece alívio — não peso.' },
  
  // Bloco 2: O Problema
  { id: 11, block: 2, ref: 'Isaías 53:6', text: 'Todos nós andávamos desgarrados como ovelhas; cada um se desviava pelo seu caminho, mas o Senhor fez cair sobre ele a iniquidade de nós todos.', comment: 'A natureza humana é como a de ovelhas sem pastor: facilmente se desviam.' },
  { id: 12, block: 2, ref: 'Romanos 3:23', text: 'Pois todos pecaram e estão destituídos da glória de Deus.', comment: 'A realidade espiritual de todos nós: pecadores carentes da presença de Deus.' },
  { id: 13, block: 2, ref: 'Salmos 14:2-3', text: 'Do céu o Senhor olha para os filhos dos homens, para ver se há alguém que tenha entendimento, alguém que busque a Deus. Todos se desviaram, igualmente se corromperam; não há ninguém que faça o bem, não há nem um sequer.', comment: 'Mesmo a bondade humana está distante da santidade de Deus.' },
  { id: 14, block: 2, ref: 'João 3:19', text: 'Este é o julgamento: a luz veio ao mundo, mas os homens amaram as trevas e não a luz, porque as suas obras eram más.', comment: 'A resistência à verdade revela o conflito entre luz e trevas no coração humano.' },
  { id: 15, block: 2, ref: 'Efésios 2:1', text: 'Vocês estavam mortos em suas transgressões e pecados.', comment: 'A separação espiritual é um estado de morte interior.' },
  { id: 16, block: 2, ref: 'Isaías 59:2', text: 'Mas as suas iniquidades fizeram separação entre vocês e o seu Deus; os seus pecados esconderam de vocês o rosto dele, e por isso ele não os ouvirá.', comment: 'O pecado cria uma barreira entre Deus e o ser humano.' },
  { id: 17, block: 2, ref: 'Romanos 6:23a', text: 'Pois o salário do pecado é a morte...', comment: 'O resultado inevitável de uma vida afastada de Deus.' },
  { id: 18, block: 2, ref: 'Atos 17:30', text: 'No passado Deus não levou em conta essa ignorância, mas agora ordena que todos, em todo lugar, se arrependam.', comment: 'Deus chama todos à mudança de mente e direção.' },
  { id: 19, block: 2, ref: 'Jeremias 29:13', text: 'Vocês me buscarão e me encontrarão quando me buscarem de todo o coração.', comment: 'Deus quer ser encontrado, mas deseja um coração sincero.' },
  { id: 20, block: 2, ref: 'João 6:44', text: 'Ninguém pode vir a mim se o Pai, que me enviou, não o atrair; e eu o ressuscitarei no último dia.', comment: 'O convite divino é uma obra de amor que parte do próprio Deus.' },

  // Bloco 3: A Promessa
  { id: 21, block: 3, ref: 'Gênesis 3:15', text: 'Porei inimizade entre você e a mulher, entre a sua descendência e o descendente dela; este lhe ferirá a cabeça, e você lhe ferirá o calcanhar.', comment: 'A primeira promessa de um Redentor, logo após a queda.' },
  { id: 22, block: 3, ref: 'Isaías 7:14', text: 'Por isso o Senhor mesmo lhes dará um sinal: a virgem ficará grávida e dará à luz um filho, e o chamará Emanuel.', comment: 'Centenas de anos antes, a vinda de "Deus conosco" já era anunciada.' },
  { id: 23, block: 3, ref: 'Isaías 9:6', text: 'Porque um menino nos nasceu, um filho nos foi dado, e o governo está sobre os seus ombros. E ele será chamado Maravilhoso Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz.', comment: 'A promessa não era de um simples homem, mas do próprio Deus vindo nos governar em paz.' },
  { id: 24, block: 3, ref: 'Miquéias 5:2', text: 'Mas tu, Belém-Efrata, embora pequena entre os clãs de Judá, de ti virá para mim aquele que será o governante sobre Israel.', comment: 'Até o local do nascimento do Messias foi detalhadamente profetizado.' },
  { id: 25, block: 3, ref: 'Gálatas 4:4-5', text: 'Mas, quando chegou a plenitude do tempo, Deus enviou seu Filho, nascido de mulher, nascido debaixo da lei, a fim de redimir os que estavam sob a lei.', comment: 'A vinda de Jesus não foi um acidente. Aconteceu no tempo perfeito de Deus.' },
  { id: 26, block: 3, ref: 'Ezequiel 36:26', text: 'Darei a vocês um coração novo e porei um espírito novo em vocês; tirarei de vocês o coração de pedra e lhes darei um coração de carne.', comment: 'A promessa não era apenas de perdão, mas de uma transformação interior completa.' },
  { id: 27, block: 3, ref: 'Jeremias 31:33', text: 'Porei a minha lei no íntimo deles e a escreverei nos seus corações. Serei o Deus deles, e eles serão o meu povo.', comment: 'A obediência deixaria de ser por obrigação externa e passaria a ser por um desejo interno, gerado por Deus.' },
  { id: 28, block: 3, ref: 'João 1:14', text: 'Aquele que é a Palavra tornou-se carne e viveu entre nós. Vimos a sua glória, glória como do Unigênito vindo do Pai, cheio de graça e de verdade.', comment: 'A promessa se cumpriu. A Palavra se fez gente.' },
  { id: 29, block: 3, ref: 'Lucas 24:46-47', text: 'E lhes disse: "Está escrito que o Cristo haveria de sofrer e ressuscitar dos mortos no terceiro dia, e que em seu nome seria pregado o arrependimento para perdão de pecados a todas as nações".', comment: 'O plano completo, incluindo a morte e ressurreição, sempre foi o plano de Deus.' },
  { id: 30, block: 3, ref: '2 Pedro 1:4', text: 'Por intermédio destas ele nos deu as suas grandiosas e preciosas promessas, para que por elas vocês se tornassem participantes da natureza divina.', comment: 'O objetivo final da promessa é nos fazer compartilhar do caráter do próprio Deus.' },

  // Bloco 4: Quem é Jesus
  { id: 31, block: 4, ref: 'João 14:6', text: 'Respondeu Jesus: "Eu sou o caminho, a verdade e a vida. Ninguém vem ao Pai, a não ser por mim."', comment: 'Jesus não aponta um caminho. Ele É o caminho.' },
  { id: 32, block: 4, ref: 'Colossenses 1:15', text: 'Ele é a imagem do Deus invisível, o primogênito de toda a criação.', comment: 'Quer saber como Deus é? Olhe para Jesus.' },
  { id: 33, block: 4, ref: 'Hebreus 1:3', text: 'O Filho é o resplendor da glória de Deus e a expressão exata do seu ser, sustentando todas as coisas por sua palavra poderosa.', comment: 'Jesus não é apenas um reflexo de Deus; Ele é a manifestação exata do Seu ser.' },
  { id: 34, block: 4, ref: 'João 8:58', text: 'Respondeu-lhes Jesus: "Eu lhes digo a verdade: Antes de Abraão nascer, EU SOU!"', comment: 'Aqui, Jesus usa o mesmo nome que Deus usou para se revelar a Moisés, afirmando Sua divindade e eternidade.' },
  { id: 35, block: 4, ref: 'João 10:11', text: 'Eu sou o bom pastor. O bom pastor dá a sua vida pelas ovelhas.', comment: 'Ele não é um líder qualquer. Ele é um protetor que se sacrifica por nós.' },
  { id: 36, block: 4, ref: 'João 11:25', text: 'Disse-lhe Jesus: "Eu sou a ressurreição e a vida. Aquele que crê em mim, ainda que morra, viverá".', comment: 'Jesus tem poder sobre a morte. Nele, a morte é apenas uma passagem.' },
  { id: 37, block: 4, ref: 'João 1:1', text: 'No princípio era aquele que é a Palavra. Ele estava com Deus, e era Deus.', comment: 'Este versículo afirma a divindade e a eternidade de Jesus de forma inequívoca.' },
  { id: 38, block: 4, ref: 'Filipenses 2:6-7', text: 'Que, sendo em forma de Deus, não teve por usurpação ser igual a Deus, mas esvaziou-se a si mesmo, tomando a forma de servo.', comment: 'O Rei do universo se fez servo por amor a nós. Esta é a humildade de Cristo.' },
  { id: 39, block: 4, ref: '1 Timóteo 2:5', text: 'Pois há um só Deus e um só mediador entre Deus e os homens: o homem Cristo Jesus.', comment: 'Jesus é a ponte perfeita e única que nos reconecta a Deus.' },
  { id: 40, block: 4, ref: 'Apocalipse 1:8', text: 'Eu sou o Alfa e o Ômega, diz o Senhor Deus, o que é, o que era e o que há de vir, o Todo-poderoso.', comment: 'Jesus está no controle do início, do meio e do fim de todas as coisas.' },

  // Bloco 5: A Obra da Cruz
  { id: 41, block: 5, ref: 'Romanos 5:8', text: 'Mas Deus demonstra seu amor por nós: Cristo morreu em nosso favor quando ainda éramos pecadores.', comment: 'O amor de Deus não esperou que melhorássemos. A cruz é a prova de um amor incondicional.' },
  { id: 42, block: 5, ref: 'Isaías 53:5', text: 'Mas ele foi transpassado por causa das nossas transgressões, foi esmagado por causa de nossas iniquidades; o castigo que nos trouxe paz estava sobre ele, e pelas suas feridas fomos curados.', comment: 'A cruz foi uma troca. Ele levou nosso castigo para que pudéssemos ter Sua paz.' },
  { id: 43, block: 5, ref: '2 Coríntios 5:21', text: 'Deus tornou pecado por nós aquele que não tinha pecado, para que nele nos tornássemos justiça de Deus.', comment: 'A maior de todas as trocas: nossa injustiça pela justiça perfeita de Cristo.' },
  { id: 44, block: 5, ref: '1 Pedro 2:24', text: 'Ele mesmo levou em seu corpo os nossos pecados sobre o madeiro, a fim de que morrêssemos para os pecados e vivêssemos para a justiça.', comment: 'A morte de Cristo na cruz nos libertou do poder do pecado.' },
  { id: 45, block: 5, ref: 'Colossenses 2:14', text: '...tendo cancelado o escrito de dívida, que era contra nós e que constava de ordenanças, o qual nos era prejudicial, removeu-o inteiramente, cravando-o na cruz.', comment: 'Na cruz, nossa "conta" com Deus foi paga integralmente. A dívida foi cancelada.' },
  { id: 46, block: 5, ref: 'Gálatas 3:13', text: 'Cristo nos redimiu da maldição da lei, fazendo-se maldição em nosso lugar.', comment: 'Jesus tomou sobre si a maldição que merecíamos para que pudéssemos receber a bênção.' },
  { id: 47, block: 5, ref: 'Efésios 2:13', text: 'Mas agora, em Cristo Jesus, vocês, que antes estavam longe, foram aproximados mediante o sangue de Cristo.', comment: 'O sangue de Jesus na cruz destruiu a distância que o pecado criou entre nós e Deus.' },
  { id: 48, block: 5, ref: 'Hebreus 9:22', text: 'De fato, segundo a lei, quase todas as coisas são purificadas com sangue, e sem derramamento de sangue não há perdão.', comment: 'O sacrifício de Jesus foi o único e perfeito sacrifício necessário para o nosso perdão.' },
  { id: 49, block: 5, ref: '1 Coríntios 1:18', text: 'Pois a mensagem da cruz é loucura para os que estão perecendo, mas para nós, que estamos sendo salvos, é o poder de Deus.', comment: 'A cruz pode parecer fraqueza para o mundo, mas para nós, é a maior demonstração do poder de Deus.' },
  { id: 50, block: 5, ref: 'Romanos 6:23b', text: '...mas o dom gratuito de Deus é a vida eterna em Cristo Jesus, nosso Senhor.', comment: 'A consequência do pecado é a morte, mas o resultado da obra da cruz é um presente: a vida eterna.' },

  // Bloco 6: O Convite
  { id: 51, block: 6, ref: 'João 3:16', text: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.', comment: 'O convite mais famoso e completo: o amor de Deus, o sacrifício de Jesus e a condição da fé.' },
  { id: 52, block: 6, ref: 'Atos 3:19', text: 'Arrependam-se, pois, e voltem-se para Deus, para que os seus pecados sejam cancelados.', comment: 'O convite envolve duas ações: arrepender-se (mudar de direção) e voltar-se para Deus.' },
  { id: 53, block: 6, ref: 'Romanos 10:9', text: 'Se você confessar com a sua boca que Jesus é Senhor e crer em seu coração que Deus o ressuscitou dentre os mortos, você será salvo.', comment: 'A fé não é apenas um sentimento, mas uma confissão pública e uma crença interior.' },
  { id: 54, block: 6, ref: 'Efésios 2:8-9', text: 'Pois vocês são salvos pela graça, por meio da fé, e isto não vem de vocês, é dom de Deus; não por obras, para que ninguém se glorie.', comment: 'A salvação é um presente. Nossa única parte é recebê-lo pela fé, não por merecimento.' },
  { id: 55, block: 6, ref: 'João 1:12', text: 'Contudo, aos que o receberam, aos que creram em seu nome, deu-lhes o direito de se tornarem filhos de Deus.', comment: 'Receber a Jesus não é apenas ser perdoado, é ser adotado na família de Deus.' },
  { id: 56, block: 6, ref: 'Isaías 1:18', text: '"Venham, vamos refletir juntos", diz o Senhor. "Embora os seus pecados sejam vermelhos como escarlate, eles se tornarão brancos como a neve".', comment: 'Deus nos convida a um diálogo, prometendo uma purificação completa, não importa o tamanho do nosso pecado.' },
  { id: 57, block: 6, ref: 'Mateus 7:7', text: 'Peçam, e lhes será dado; busquem, e encontrarão; batam, e a porta lhes será aberta.', comment: 'O convite de Deus é para os persistentes. Ele promete responder aos que o buscam ativamente.' },
  { id: 58, block: 6, ref: 'Marcos 1:15', text: '"O tempo é chegado", dizia ele. "O Reino de Deus está próximo. Arrependam-se e creiam nas boas-novas!"', comment: 'O convite de Jesus é urgente. O tempo de responder é agora.' },
  { id: 59, block: 6, ref: 'Apocalipse 22:17', text: 'O Espírito e a noiva dizem: "Vem!" E todo aquele que ouve diga: "Vem!" Quem tiver sede, venha; e quem quiser, beba de graça da água da vida.', comment: 'O convite final da Bíblia é aberto a todos. Basta ter sede.' },
  { id: 60, block: 6, ref: 'Josué 24:15', text: '...escolham hoje a quem irão servir... Eu e a minha casa serviremos ao Senhor.', comment: 'A fé é uma decisão. Hoje é o dia de escolher.' },

  // Bloco 7: A Transformação
  { id: 61, block: 7, ref: '2 Coríntios 5:17', text: 'Portanto, se alguém está em Cristo, é nova criação. As coisas antigas já passaram; eis que surgiram coisas novas!', comment: 'Em Cristo, não somos uma versão melhorada do velho \'eu\'. Somos uma pessoa completamente nova.' },
  { id: 62, block: 7, ref: 'Gálatas 2:20', text: 'Fui crucificado com Cristo. Assim, já não sou eu quem vive, mas Cristo vive em mim.', comment: 'A vida cristã é a troca da nossa vida pela vida de Cristo em nós.' },
  { id: 63, block: 7, ref: 'Romanos 12:2', text: 'Não se amoldem ao padrão deste mundo, mas transformem-se pela renovação da sua mente.', comment: 'A transformação acontece de dentro para fora, começando pela forma como pensamos.' },
  { id: 64, block: 7, ref: 'Efésios 4:22-24', text: 'Quanto à antiga maneira de viver, vocês foram ensinados a despir-se do velho homem... a serem renovados no modo de pensar e a revestir-se do novo homem.', comment: 'A transformação é um processo ativo de \'despir\' o velho e \'vestir\' o novo.' },
  { id: 65, block: 7, ref: 'Romanos 8:1', text: 'Portanto, agora já não há condenação para os que estão em Cristo Jesus.', comment: 'A primeira grande transformação: a culpa é removida. Vivemos agora debaixo da graça.' },
  { id: 66, block: 7, ref: '1 Pedro 2:9', text: 'Vocês, porém, são geração eleita, sacerdócio real, nação santa, povo exclusivo de Deus, para anunciar as grandezas daquele que os chamou das trevas para a sua maravilhosa luz.', comment: 'Nossa identidade mudou. De anônimos a realeza. De perdidos a povo com propósito.' },
  { id: 67, block: 7, ref: 'Romanos 6:4', text: 'Fomos, pois, sepultados com ele na morte pelo batismo, para que, como Cristo foi ressuscitado dos mortos mediante a glória do Pai, também nós vivamos em novidade de vida.', comment: 'A vida em Cristo não é apenas para a eternidade, mas para ser vivida aqui e agora, de uma forma completamente nova.' },
  { id: 68, block: 7, ref: 'Filipenses 1:6', text: 'Estou convencido de que aquele que começou boa obra em vocês, vai completá-la até o dia de Cristo Jesus.', comment: 'A transformação é garantida, não por nossa força, mas pela fidelidade de Deus.' },
  { id: 69, block: 7, ref: 'Colossenses 3:1-2', text: 'Portanto, já que vocês ressuscitaram com Cristo, procurem as coisas que são do alto... Mantenham o pensamento nas coisas do alto, e não nas coisas terrenas.', comment: 'Uma mente transformada busca uma perspectiva celestial para a vida terrena.' },
  { id: 70, block: 7, ref: 'Efésios 2:10', text: 'Porque somos criação de Deus realizada em Cristo Jesus para fazermos boas obras, as quais Deus preparou antes para nós as praticarmos.', comment: 'Fomos transformados com um propósito: viver as boas obras que Deus já planejou para nós.' },

  // Bloco 8: A Jornada
  { id: 71, block: 8, ref: 'João 14:16-17', text: 'E eu pedirei ao Pai, e ele lhes dará outro Conselheiro para estar com vocês para sempre, o Espírito da verdade.', comment: 'Jesus não nos deixou órfãos. Temos um Ajudador divino para a jornada.' },
  { id: 72, block: 8, ref: 'Gálatas 5:22-23', text: 'Mas o fruto do Espírito é amor, alegria, paz, paciência, amabilidade, bondade, fidelidade, mansidão e domínio próprio.', comment: 'O caráter de Cristo é formado em nós pelo Espírito Santo, não por nosso esforço.' },
  { id: 73, block: 8, ref: 'Romanos 8:26', text: 'Da mesma forma o Espírito nos ajuda em nossa fraqueza, pois não sabemos como orar, mas o próprio Espírito intercede por nós com gemidos inexprimíveis.', comment: 'Até em nossa oração, não estamos sozinhos. O Espírito nos ajuda.' },
  { id: 74, block: 8, ref: 'Gálatas 5:16', text: 'Por isso digo: vivam pelo Espírito, e de modo nenhum satisfarão os desejos da carne.', comment: 'A vitória sobre o pecado na jornada cristã vem de uma vida guiada pelo Espírito Santo.' },
  { id: 75, block: 8, ref: '1 Coríntios 6:19', text: 'Acaso não sabem que o corpo de vocês é santuário do Espírito Santo que habita em vocês, que lhes foi dado por Deus?', comment: 'A presença de Deus não está em um templo, mas dentro de você. Isso muda como vivemos.' },
  { id: 76, block: 8, ref: 'Atos 1:8', text: 'Mas receberão poder quando o Espírito Santo descer sobre vocês, e serão minhas testemunhas...', comment: 'O Espírito Santo nos dá poder para cumprir nossa missão de sermos testemunhas de Jesus.' },
  { id: 77, block: 8, ref: 'João 16:13', text: 'Mas quando o Espírito da verdade vier, ele os guiará a toda a verdade.', comment: 'O Espírito Santo é nosso guia pessoal para o entendimento das coisas de Deus.' },
  { id: 78, block: 8, ref: 'Efésios 5:18', text: 'Não se embriaguem com vinho, que leva à libertinagem, mas deixem-se encher pelo Espírito.', comment: 'Ser cheio do Espírito não é um evento único, mas uma busca contínua.' },
  { id: 79, block: 8, ref: '2 Coríntios 3:17', text: 'Ora, o Senhor é o Espírito e, onde está o Espírito do Senhor, ali há liberdade.', comment: 'Andar com o Espírito Santo é experimentar a verdadeira liberdade do pecado e da religiosidade.' },
  { id: 80, block: 8, ref: 'Romanos 8:14', text: 'Porque todos os que são guiados pelo Espírito de Deus são filhos de Deus.', comment: 'Ser guiado pelo Espírito é a marca registrada de um verdadeiro filho de Deus.' },

  // Bloco 9: A Prática
  { id: 81, block: 9, ref: 'Tiago 1:22', text: 'Sejam praticantes da palavra, e não apenas ouvintes, enganando-se a si mesmos.', comment: 'A fé genuína se manifesta em obediência. Ouvir sem praticar é autoengano.' },
  { id: 82, block: 9, ref: 'Hebreus 10:24-25', text: 'E consideremo-nos uns aos outros para nos incentivarmos ao amor e às boas obras. Não deixemos de reunir-nos como igreja, como é costume de alguns.', comment: 'A vida cristã não é uma jornada solitária. Precisamos da comunidade da fé.' },
  { id: 83, block: 9, ref: '1 João 4:7', text: 'Amados, amemo-nos uns aos outros, pois o amor procede de Deus. Aquele que ama é nascido de Deus e conhece a Deus.', comment: 'A prova mais tangível de que conhecemos a Deus é a nossa capacidade de amar.' },
  { id: 84, block: 9, ref: 'Miquéias 6:8', text: 'Ele mostrou a você, ó homem, o que é bom e o que o Senhor exige: pratique a justiça, ame a fidelidade e ande humildemente com o seu Deus.', comment: 'Um resumo da vida cristã prática: justiça com os outros, amor à misericórdia e humildade com Deus.' },
  { id: 85, block: 9, ref: 'Colossenses 3:23', text: 'Tudo o que fizerem, façam de todo o coração, como para o Senhor, e não para os homens.', comment: 'Nossas atividades diárias, do trabalho às tarefas domésticas, podem se tornar atos de adoração.' },
  { id: 86, block: 9, ref: 'Efésios 6:11', text: 'Vistam toda a armadura de Deus, para poderem ficar firmes contra as ciladas do diabo.', comment: 'A vida cristã é uma batalha espiritual, e Deus nos providenciou a proteção necessária.' },
  { id: 87, block: 9, ref: '1 Pedro 5:7', text: 'Lancem sobre ele toda a sua ansiedade, porque ele tem cuidado de vocês.', comment: 'A prática da confiança envolve entregar ativamente nossas preocupações a Deus.' },
  { id: 88, block: 9, ref: 'Mateus 22:37-39', text: '"Ame o Senhor, o seu Deus, de todo o seu coração... E o segundo, semelhante a este, é: Ame o seu próximo como a si mesmo."', comment: 'Jesus resumiu todos os mandamentos nestes dois: amor a Deus e amor ao próximo.' },
  { id: 89, block: 9, ref: 'Filipenses 4:6', text: 'Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus.', comment: 'A oração com gratidão é o antídoto bíblico para a ansiedade.' },
  { id: 90, block: 9, ref: 'Gálatas 6:2', text: 'Levem os fardos uns dos outros e, assim, cumpram a lei de Cristo.', comment: 'A vida em comunidade cristã envolve apoio mútuo prático e sacrificial.' },

  // Bloco 10: A Esperança
  { id: 91, block: 10, ref: 'João 14:2-3', text: 'Na casa de meu Pai há muitos aposentos... Vou preparar-lhes lugar. E se eu for e lhes preparar lugar, voltarei e os levarei para mim, para que vocês estejam onde eu estiver.', comment: 'A promessa da volta de Jesus e de um lugar preparado para nós é a nossa maior esperança.' },
  { id: 92, block: 10, ref: 'Apocalipse 21:4', text: 'Ele enxugará dos seus olhos toda lágrima. Não haverá mais morte, nem tristeza, nem choro, nem dor, pois a antiga ordem já passou.', comment: 'A eternidade com Deus será um lugar de restauração completa, sem mais sofrimento.' },
  { id: 93, block: 10, ref: '1 Coríntios 15:54-55', text: '...então se cumprirá a palavra que está escrita: "A morte foi destruída pela vitória". "Onde está, ó morte, a sua vitória? Onde está, ó morte, o seu aguilhão?"', comment: 'Pela ressurreição de Cristo, a morte foi derrotada. Ela não tem a palavra final.' },
  { id: 94, block: 10, ref: '1 Tessalonicenses 4:16-17', text: 'Pois, dada a ordem, com a voz do arcanjo e o ressoar da trombeta de Deus, o próprio Senhor descerá dos céus... e seremos arrebatados... para nos encontrarmos com o Senhor nos ares.', comment: 'A promessa do arrebatamento da igreja é um dos eventos mais aguardados da nossa fé.' },
  { id: 95, block: 10, ref: 'Filipenses 3:20-21', text: 'A nossa cidadania, porém, está nos céus, de onde esperamos ansiosamente o Salvador... que transformará os nossos corpos humilhados, para serem semelhantes ao seu corpo glorioso.', comment: 'Somos cidadãos do céu vivendo como embaixadores na terra, aguardando nossa morada final.' },
  { id: 96, block: 10, ref: '2 Coríntios 4:17', text: 'Pois os nossos sofrimentos leves e momentâneos estão produzindo para nós uma glória eterna que pesa mais do que todos eles.', comment: 'A perspectiva da eternidade muda o peso dos nossos sofrimentos presentes.' },
  { id: 97, block: 10, ref: 'Tito 2:13', text: '...enquanto aguardamos a bendita esperança: a gloriosa manifestação de nosso grande Deus e Salvador, Jesus Cristo.', comment: 'Viver na expectativa da volta de Cristo é o que a Bíblia chama de "bendita esperança".' },
  { id: 98, block: 10, ref: 'Apocalipse 22:20', text: 'Aquele que dá testemunho destas coisas diz: "Sim, venho em breve!" Amém. Vem, Senhor Jesus!', comment: 'A resposta do coração da igreja ao longo dos séculos à promessa da volta de Cristo.' },
  { id: 99, block: 10, ref: 'Romanos 8:18', text: 'Considero que os nossos sofrimentos atuais não podem ser comparados com a glória que em nós será revelada.', comment: 'A glória que nos espera é incomparavelmente maior do que qualquer dor que possamos enfrentar aqui.' },
  { id: 100, block: 10, ref: 'Apocalipse 11:15', text: 'O sétimo anjo tocou a sua trombeta, e houve altas vozes no céu que diziam: "O reino do mundo se tornou de nosso Senhor e do seu Cristo, e ele reinará para todo o sempre".', comment: 'A certeza final: a vitória pertence a Cristo, e Seu reino jamais terá fim. Aleluia!' },
];
