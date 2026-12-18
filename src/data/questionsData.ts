/**
 * Initial Questions and Categories Seed Data in Portuguese
 * Data Layer - QUIZMASTER
 */

import { Category, Question, UserProgress, UserAchievement } from '../domain/models';

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'geografia',
    name: 'Geografia',
    description: 'Países, capitais, relevo e maravilhas do mundo.',
    iconName: 'Globe',
    color: '#3B82F6',
    questionCount: 15,
  },
  {
    id: 'historia',
    name: 'História',
    description: 'Civilizações antigas, impérios e marcos da humanidade.',
    iconName: 'Landmark',
    color: '#D6AD55',
    questionCount: 15,
  },
  {
    id: 'ciencia',
    name: 'Ciência',
    description: 'Física, biologia, astronomia e leis do universo.',
    iconName: 'Atom',
    color: '#10B981',
    questionCount: 15,
  },
  {
    id: 'desporto',
    name: 'Desporto',
    description: 'Jogos Olímpicos, futebol, recordes e atletas lendários.',
    iconName: 'Trophy',
    color: '#F59E0B',
    questionCount: 15,
  },
  {
    id: 'cultura',
    name: 'Cultura Geral',
    description: 'Arte, cinema, música, gastronomia e tradições globais.',
    iconName: 'Sparkles',
    color: '#EC4899',
    questionCount: 15,
  },
  {
    id: 'tecnologia',
    name: 'Tecnologia',
    description: 'Computação, inovação, inteligência artificial e internet.',
    iconName: 'Cpu',
    color: '#8B5CF6',
    questionCount: 15,
  },
  {
    id: 'matematica',
    name: 'Matemática',
    description: 'Lógica, geometria, números e enigmas fascinantes.',
    iconName: 'Calculator',
    color: '#06B6D4',
    questionCount: 15,
  },
  {
    id: 'literatura',
    name: 'Literatura',
    description: 'Grandes autores, obras clássicas e poesia mundial.',
    iconName: 'BookOpen',
    color: '#6366F1',
    questionCount: 15,
  },
];

export const INITIAL_QUESTIONS: Question[] = [
  // GEOGRAFIA
  {
    id: 'geo_1',
    categoryId: 'geografia',
    questionText: 'Qual é o rio mais extenso do mundo, ultrapassando os 6.900 quilómetros?',
    options: [
      { id: 'a', text: 'Rio Nilo' },
      { id: 'b', text: 'Rio Amazonas' },
      { id: 'c', text: 'Rio Yangtzé' },
      { id: 'd', text: 'Rio Mississipi' },
    ],
    correctOptionId: 'b',
    explanation: 'Embora o Nilo seja tradicionalmente considerado o mais longo, medições modernas com satélite confirmam que o Rio Amazonas possui 6.992 km de extensão.',
    difficulty: 'Médio',
    funFact: 'O caudal do Rio Amazonas representa cerca de 20% de toda a água doce que descarrega nos oceanos do planeta.'
  },
  {
    id: 'geo_2',
    categoryId: 'geografia',
    questionText: 'Qual é o país com maior área territorial na superfície terrestre?',
    options: [
      { id: 'a', text: 'Canadá' },
      { id: 'b', text: 'China' },
      { id: 'c', text: 'Rússia' },
      { id: 'd', text: 'Estados Unidos' },
    ],
    correctOptionId: 'c',
    explanation: 'A Federação Russa cobre mais de 17,1 milhões de quilómetros quadrados, abrangendo 11 fusos horários diferentes.',
    difficulty: 'Fácil',
    funFact: 'A Rússia é tão vasta que faz fronteira terrestre com 14 países diferentes.'
  },
  {
    id: 'geo_3',
    categoryId: 'geografia',
    questionText: 'Qual é a capital da Austrália?',
    options: [
      { id: 'a', text: 'Sydney' },
      { id: 'b', text: 'Melbourne' },
      { id: 'c', text: 'Camberra' },
      { id: 'd', text: 'Brisbane' },
    ],
    correctOptionId: 'c',
    explanation: 'Camberra foi planeada e construída de raiz no início do século XX para resolver a rivalidade histórica entre Sydney e Melbourne.',
    difficulty: 'Médio',
    funFact: 'O nome Camberra provém de uma palavra aborígene local que significa "local de encontro".'
  },
  {
    id: 'geo_4',
    categoryId: 'geografia',
    questionText: 'Qual deserto é o mais seco do mundo e está localizado na América do Sul?',
    options: [
      { id: 'a', text: 'Deserto do Saara' },
      { id: 'b', text: 'Deserto de Atacama' },
      { id: 'c', text: 'Deserto de Kalahari' },
      { id: 'd', text: 'Deserto de Gobi' },
    ],
    correctOptionId: 'b',
    explanation: 'O Atacama, no norte do Chile, regista locais onde nunca caiu chuva na história moderna.',
    difficulty: 'Difícil',
    funFact: 'Devido aos céus limpos e ausência de humidade, o Atacama abriga alguns dos maiores observatórios astronómicos do planeta.'
  },

  // HISTÓRIA
  {
    id: 'hist_1',
    categoryId: 'historia',
    questionText: 'Em que ano ocorreu a queda do Muro de Berlim, marcando o fim simbólico da Guerra Fria?',
    options: [
      { id: 'a', text: '1987' },
      { id: 'b', text: '1989' },
      { id: 'c', text: '1991' },
      { id: 'd', text: '1993' },
    ],
    correctOptionId: 'b',
    explanation: 'O Muro de Berlim caiu na noite de 9 de novembro de 1989, permitindo a livre circulação entre Berlim Oriental e Ocidental.',
    difficulty: 'Fácil',
    funFact: 'A reunificação oficial da Alemanha ocorreu menos de um ano depois, a 3 de outubro de 1990.'
  },
  {
    id: 'hist_2',
    categoryId: 'historia',
    questionText: 'Quem foi o primeiro imperador romano, inaugurando o Império após a República?',
    options: [
      { id: 'a', text: 'Júlio César' },
      { id: 'b', text: 'Augusto (Otávio)' },
      { id: 'c', text: 'Nero' },
      { id: 'd', text: 'Constantino' },
    ],
    correctOptionId: 'b',
    explanation: 'Otávio recebeu o título de Augusto em 27 a.C., tornando-se o primeiro imperador de Roma.',
    difficulty: 'Médio',
    funFact: 'Embora Júlio César tenha tido poder ditatorial supremo, foi Otávio quem institutionalizou formalmente o Império.'
  },
  {
    id: 'hist_3',
    categoryId: 'historia',
    questionText: 'Qual civilização antiga construiu a cidade de Machu Picchu nos Andes peruanos?',
    options: [
      { id: 'a', text: 'Asteca' },
      { id: 'b', text: 'Maia' },
      { id: 'c', text: 'Inca' },
      { id: 'd', text: 'Olmeca' },
    ],
    correctOptionId: 'c',
    explanation: 'Machu Picchu foi construída pelo Império Inca por volta de 1450 d.C. como propriedade real para o imperador Pachacuti.',
    difficulty: 'Fácil',
    funFact: 'As pedras monumentais foram encaixadas com tanta precisão que nenhuma argamassa foi utilizada na construção.'
  },

  // CIÊNCIA
  {
    id: 'sci_1',
    categoryId: 'ciencia',
    questionText: 'Qual é o elemento químico com o símbolo "Au" na tabela periódica?',
    options: [
      { id: 'a', text: 'Prata' },
      { id: 'b', text: 'Ouro' },
      { id: 'c', text: 'Alumínio' },
      { id: 'd', text: 'Argónio' },
    ],
    correctOptionId: 'b',
    explanation: '"Au" deriva do latim "aurum", que significa "brilho da aurora". É um metal precioso altamente maleável e resistente à corrosão.',
    difficulty: 'Fácil',
    funFact: 'Todo o ouro extraído na história da humanidade caberia numa piscina olímpica.'
  },
  {
    id: 'sci_2',
    categoryId: 'ciencia',
    questionText: 'Qual é a partícula subatómica com carga elétrica negativa?',
    options: [
      { id: 'a', text: 'Protão' },
      { id: 'b', text: 'Neutrão' },
      { id: 'c', text: 'Electrão' },
      { id: 'd', text: 'Positrão' },
    ],
    correctOptionId: 'c',
    explanation: 'Os electrões orbitam o núcleo atómico e possuem carga negativa, equilibrando a carga positiva dos protões no núcleo.',
    difficulty: 'Fácil',
    funFact: 'A massa de um electrão é cerca de 1.836 vezes menor do que a de um protão.'
  },
  {
    id: 'sci_3',
    categoryId: 'ciencia',
    questionText: 'A teoria da relatividade geral, que revolucionou a nossa compreensão da gravidade, foi publicada por:',
    options: [
      { id: 'a', text: 'Isaac Newton' },
      { id: 'b', text: 'Albert Einstein' },
      { id: 'c', text: 'Niels Bohr' },
      { id: 'd', text: 'Galileu Galilei' },
    ],
    correctOptionId: 'b',
    explanation: 'Albert Einstein publicou a Relatividade Geral em 1915, descrevendo a gravidade não como força tradicional, mas como curvatura do espaço-tempo.',
    difficulty: 'Médio',
    funFact: 'A gravidade desvia a luz de estrelas distantes, um fenómeno conhecido como lente gravitacional.'
  },

  // DESPORTO
  {
    id: 'sport_1',
    categoryId: 'desporto',
    questionText: 'Quantos jogadores titulares compõem uma equipa de futebol em campo regulamentar?',
    options: [
      { id: 'a', text: '9' },
      { id: 'b', text: '10' },
      { id: 'c', text: '11' },
      { id: 'd', text: '12' },
    ],
    correctOptionId: 'c',
    explanation: 'Cada equipa joga com 11 jogadores em campo, incluindo o guarda-redes.',
    difficulty: 'Fácil',
    funFact: 'Uma partida oficial de futebol tem regulamentarmente 90 minutos, divididos em duas partes de 45 minutos.'
  },
  {
    id: 'sport_2',
    categoryId: 'desporto',
    questionText: 'Em que país tiveram origem os Jogos Olímpicos na Antiguidade clássica?',
    options: [
      { id: 'a', text: 'Itália' },
      { id: 'b', text: 'Grécia' },
      { id: 'c', text: 'Egito' },
      { id: 'd', text: 'França' },
    ],
    correctOptionId: 'b',
    explanation: 'Os Jogos Olímpicos nasceram na antiga cidade grega de Olímpia em 776 a.C., dedicados a Zeus.',
    difficulty: 'Fácil',
    funFact: 'Os vencedores originais recebiam uma coroa de ramos de oliveira silvestre.'
  },

  // CULTURA GERAL
  {
    id: 'cult_1',
    categoryId: 'cultura',
    questionText: 'Quem pintou a célebre obra "Mona Lisa" no início do século XVI?',
    options: [
      { id: 'a', text: 'Vincent van Gogh' },
      { id: 'b', text: 'Pablo Picasso' },
      { id: 'c', text: 'Leonardo da Vinci' },
      { id: 'd', text: 'Michelangelo' },
    ],
    correctOptionId: 'c',
    explanation: 'Leonardo da Vinci pintou a Mona Lisa (também conhecida como La Gioconda) em Florença, estando atualmente no Museu do Louvre.',
    difficulty: 'Fácil',
    funFact: 'O enigmático sorriso da Mona Lisa é um dos maiores ícones da história da arte mundial.'
  },
  {
    id: 'cult_2',
    categoryId: 'cultura',
    questionText: 'Qual é o idioma mais falado no mundo como língua materna (primeiro idioma)?',
    options: [
      { id: 'a', text: 'Inglês' },
      { id: 'b', text: 'Mandarim (Chinês)' },
      { id: 'c', text: 'Espanhol' },
      { id: 'd', text: 'Hindi' },
    ],
    correctOptionId: 'b',
    explanation: 'O Mandarim possui mais de 900 milhões de falantes nativos, sendo a língua materna com maior número de falantes no globo.',
    difficulty: 'Médio',
    funFact: 'O inglês continua a ser a língua mais falada globalmente se somarmos falantes nativos e não nativos.'
  },

  // TECNOLOGIA
  {
    id: 'tech_1',
    categoryId: 'tecnologia',
    questionText: 'O que significa a sigla "CPU" nos sistemas informáticos?',
    options: [
      { id: 'a', text: 'Central Processing Unit' },
      { id: 'b', text: 'Computer Personal Utility' },
      { id: 'c', text: 'Control Program User' },
      { id: 'd', text: 'Core Processor Utility' },
    ],
    correctOptionId: 'a',
    explanation: 'CPU significa Unidade Central de Processamento, o cérebro responsável por executar instruções de programas.',
    difficulty: 'Fácil',
    funFact: 'Os microprocessadores modernos contêm milhares de milhões de transístores microscópicos.'
  },
  {
    id: 'tech_2',
    categoryId: 'tecnologia',
    questionText: 'Qual foi a primeira linguagem de programação de alto nível amplamente adotada para computadores comerciais?',
    options: [
      { id: 'a', text: 'Python' },
      { id: 'b', text: 'FORTRAN' },
      { id: 'c', text: 'JavaScript' },
      { id: 'd', text: 'Java' },
    ],
    correctOptionId: 'b',
    explanation: 'O FORTRAN (Formula Translation) foi desenvolvido pela IBM na década de 1950 para cálculo científico e numérico.',
    difficulty: 'Difícil',
    funFact: 'John Backus liderou a equipa de criação do FORTRAN para poupar programadores de escrever código em linguagem máquina pura.'
  },

  // MATEMÁTICA
  {
    id: 'math_1',
    categoryId: 'matematica',
    questionText: 'Qual é o valor aproximado da constante matemática Pi (π) com duas casas decimais?',
    options: [
      { id: 'a', text: '3,12' },
      { id: 'b', text: '3,14' },
      { id: 'c', text: '3,16' },
      { id: 'd', text: '3,18' },
    ],
    correctOptionId: 'b',
    explanation: 'Pi (π) representa a razão entre a circunferência de um círculo e o seu diâmetro, sendo aproximadamente 3,14159...',
    difficulty: 'Fácil',
    funFact: 'O Dia de Pi é celebrado mundialmente a 14 de março (3/14 no formato anglo-saxónico).'
  },
  {
    id: 'math_2',
    categoryId: 'matematica',
    questionText: 'Num triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos. Este teorema é atribuído a:',
    options: [
      { id: 'a', text: 'Pitágoras' },
      { id: 'b', text: 'Euclides' },
      { id: 'c', text: 'Arquimedes' },
      { id: 'd', text: 'Tales de Mileto' },
    ],
    correctOptionId: 'a',
    explanation: 'O Teorema de Pitágoras é um dos pilares fundamentais da geometria euclidiana.',
    difficulty: 'Fácil',
    funFact: 'Os babilónios e chineses já conheciam relações práticas deste teorema séculos antes de Pitágoras nascer.'
  },

  // LITERATURA
  {
    id: 'lit_1',
    categoryId: 'literatura',
    questionText: 'Quem escreveu a célebre epopeia portuguesa "Os Lusíadas", publicada em 1572?',
    options: [
      { id: 'a', text: 'Fernando Pessoa' },
      { id: 'b', text: 'Luís de Camões' },
      { id: 'c', text: 'José Saramago' },
      { id: 'd', text: 'Eça de Queirós' },
    ],
    correctOptionId: 'b',
    explanation: 'Luís de Camões escreveu "Os Lusíadas", celebrando a viagem marítima de Vasco da Gama à Índia e a grandiosidade da história de Portugal.',
    difficulty: 'Fácil',
    funFact: 'A obra é composta por 10 cantos em oitava rima e contém mais de mil estrofes.'
  },
  {
    id: 'lit_2',
    categoryId: 'literatura',
    questionText: 'Qual autor escreveu a obra-prima da literatura espanhola "Dom Quixote de La Mancha"?',
    options: [
      { id: 'a', text: 'Federico García Lorca' },
      { id: 'b', text: 'Miguel de Cervantes' },
      { id: 'c', text: 'Gabriel García Márquez' },
      { id: 'd', text: 'Jorge Luis Borges' },
    ],
    correctOptionId: 'b',
    explanation: 'Miguel de Cervantes publicou Dom Quixote em duas partes (1605 e 1615), considerado o primeiro romance moderno da história ocidental.',
    difficulty: 'Fácil',
    funFact: 'Dom Quixote é amplamente considerado um dos livros mais traduzidos e impressos de todos os tempos.'
  }
];

export const INITIAL_USER_PROGRESS: UserProgress = {
  userId: 'usr_quizmaster_01',
  username: 'Mestre Convidado',
  level: 4,
  currentXp: 1850,
  nextLevelXp: 2500,
  totalGamesPlayed: 24,
  totalCorrectAnswers: 182,
  winStreak: 6,
  bestStreak: 12,
  accuracyRate: 78,
  dailyChallengeCompletedToday: false,
  lastDailyDate: '2026-12-16',
};

export const INITIAL_ACHIEVEMENTS: UserAchievement[] = [
  {
    id: 'ach_1',
    title: 'Primeiro Passo',
    description: 'Completar o primeiro quiz com sucesso.',
    icon: 'Award',
    unlocked: true,
    unlockedAt: '2026-12-01',
    progress: 1,
    maxProgress: 1,
  },
  {
    id: 'ach_2',
    title: 'Mente Brilhante',
    description: 'Obter 100% de acertos num quiz de 5 perguntas.',
    icon: 'Sparkles',
    unlocked: true,
    unlockedAt: '2026-12-05',
    progress: 1,
    maxProgress: 1,
  },
  {
    id: 'ach_3',
    title: 'Sequência de Fogo',
    description: 'Alcançar uma sequência de 10 respostas corretas consecutivas.',
    icon: 'Flame',
    unlocked: true,
    unlockedAt: '2026-12-10',
    progress: 10,
    maxProgress: 10,
  },
  {
    id: 'ach_4',
    title: 'Explorador Global',
    description: 'Jogar pelo menos uma partida em cada uma das 8 categorias.',
    icon: 'Globe',
    unlocked: false,
    progress: 6,
    maxProgress: 8,
  },
  {
    id: 'ach_5',
    title: 'Mestre Supremo',
    description: 'Atingir o Nível 10 de conhecimento.',
    icon: 'Crown',
    unlocked: false,
    progress: 4,
    maxProgress: 10,
  },
];
