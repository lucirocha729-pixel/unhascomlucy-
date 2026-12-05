export type PageId =
  | 'inicio'
  | 'profissional'
  | 'servicos'
  | 'galeria'
  | 'saude'
  | 'contato'
  | 'agendamento'
  | 'admin';

export interface NavItem {
  id: PageId;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Início' },
  { id: 'profissional', label: 'Profissional' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'saude', label: 'Saúde das Unhas' },
  { id: 'contato', label: 'Contato' },
];

export const ASSETS = {
  lucyPortrait: '/assets/aistudio/Screenshot_20260428_075452_Threads_dd3d5407.jpg',
  serviceManicure: '/src/assets/images/service_manicure_luxury_1796342281699.jpg',
  servicePedicure: '/src/assets/images/service_pedicure_spa_1796342282032.jpg',
  serviceReflexology: '/src/assets/images/service_reflexology_massage_1796342282111.jpg',
  galleryNailArt: '/src/assets/images/gallery_nail_art_gold_1796342282815.jpg',
};

export interface ServiceItem {
  id: 'manicure' | 'pedicure' | 'reflexologia' | 'spa-dos-pes';
  title: string;
  shortSubtitle: string;
  category: 'Mãos & Unhas' | 'Pés & Spa' | 'Bem-estar';
  description: string;
  carePoints: string[];
  image: string;
  imageAlt: string;
  iconType: 'manicure' | 'pedicure' | 'reflexologia' | 'spa';
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'manicure',
    title: 'Manicure',
    shortSubtitle: 'Beleza e autoestima',
    category: 'Mãos & Unhas',
    description:
      'Cuidado estético completo para as mãos e unhas, unindo acabamento delicado, alinhamento natural e atenção minuciosa às cutículas.',
    carePoints: [
      'Preparação suave e respeitosa das cutículas',
      'Lixamento técnico e nivelamento de superfície',
      'Esmaltação clássica, francesa ou acabamento natural',
      'Finalização hidratante com toque sedoso',
    ],
    image: ASSETS.serviceManicure,
    imageAlt: 'Mãos com manicure elegante e acabamento clássico em tons suaves e dourado',
    iconType: 'manicure',
  },
  {
    id: 'pedicure',
    title: 'Pedicure',
    shortSubtitle: 'Conforto e bem-estar',
    category: 'Pés & Spa',
    description:
      'Tratamento estético pensado para devolver leveza, higiene impecável e apresentação cuidadosa aos pés, em um momento tranquilo e acolhedor.',
    carePoints: [
      'Higienização cuidadosa e corte anatômico das unhas',
      'Acabamento suave para conforto ao caminhar',
      'Esmaltação uniforme com foco em durabilidade',
      'Hidratação nutritiva para a pele dos pés',
    ],
    image: ASSETS.servicePedicure,
    imageAlt: 'Pés com pedicure impecável em ambiente sereno de spa com pedras e velas',
    iconType: 'pedicure',
  },
  {
    id: 'reflexologia',
    title: 'Reflexologia',
    shortSubtitle: 'Relaxamento profundo',
    category: 'Bem-estar',
    description:
      'Técnica manual de estímulo em pontos específicos dos pés voltada ao alívio de tensões cotidianas, equilíbrio corporal e pausa restauradora.',
    carePoints: [
      'Pressão direcionada e ritmada em zonas reflexas',
      'Estímulo ao relaxamento físico e mental',
      'Uso de óleos suaves para deslizamento confortável',
      'Ritmo conduzido com calma e atenção individual',
    ],
    image: ASSETS.serviceReflexology,
    imageAlt: 'Massagem de reflexologia podal sob iluminação dourada suave',
    iconType: 'reflexologia',
  },
  {
    id: 'spa-dos-pes',
    title: 'Spa dos Pés',
    shortSubtitle: 'Bem-estar completo',
    category: 'Pés & Spa',
    description:
      'Experiência sensorial de renovação para os pés, combinando imersão morna, esfoliação delicada e hidratação intensa em atmosfera serena.',
    carePoints: [
      'Imersão relaxante em água morna com essências suaves',
      'Esfoliação delicada para renovação da pele',
      'Hidratação profunda e envolvimento confortável',
      'Sensação imediata de descanso e maciez',
    ],
    image: ASSETS.servicePedicure,
    imageAlt: 'Pés em bacia de pedra com água morna, flores e toalha macia sob luz dourada',
    iconType: 'spa',
  },
];

export const PILLARS_ABOUT = [
  {
    title: 'Higiene e Segurança',
    description: 'Protocolos rigorosos de limpeza, organização e cuidado individual em cada atendimento.',
    icon: 'shield' as const,
  },
  {
    title: 'Atendimento Personalizado',
    description: 'Cada sessão é adaptada ao estilo, sensibilidade e preferência de quem confia em nosso cuidado.',
    icon: 'heart' as const,
  },
  {
    title: 'Qualidade e Profissionalismo',
    description: 'Atenção aos mínimos detalhes para garantir acabamento refinado e duradouro.',
    icon: 'diamond' as const,
  },
  {
    title: 'Bem-estar e Relaxamento',
    description: 'Ambiente pensado para transformar o cuidado das unhas em uma pausa de calma.',
    icon: 'lotus' as const,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: 'Resultados Incríveis',
    subtitle: 'Acabamento preciso e natural em cada detalhe.',
    icon: 'diamond' as const,
  },
  {
    title: 'Atendimento Pontual',
    subtitle: 'Horário reservado exclusivamente para você.',
    icon: 'clock' as const,
  },
  {
    title: 'Cuidado Personalizado',
    subtitle: 'Escuta atenta às necessidades das suas unhas e pés.',
    icon: 'heart' as const,
  },
  {
    title: 'Bem-estar Completo',
    subtitle: 'Beleza estética unida ao descanso físico e mental.',
    icon: 'lotus' as const,
  },
];

export interface GalleryItem {
  id: string;
  styleName: string;
  title: string;
  category: 'Manicure' | 'Pedicure';
  shapeAndFinish: string;
  description: string;
  aboutColor: string;
  curiosity: string;
  whenToUse: string;
  pairsWith: string;
  image: string;
  featuredOnHome?: boolean;
}

export const INITIAL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'real-man-01',
    styleName: 'Coral Vibrante Clássico',
    title: 'Coral Vibrante Clássico',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada arredondada · Esmaltação cremosa brilhante',
    description:
      'Unhas em comprimento médio com pontas levemente arredondadas, cutículas alinhadas e esmaltação cremosa uniforme de brilho intenso.',
    aboutColor:
      'O vermelho coral aberto equilibra energia e feminilidade, iluminando o tom das mãos.',
    curiosity:
      'Tons alaranjados e corais ganharam destaque por realçarem tanto peles claras quanto bronzeadas.',
    whenToUse:
      'Ideal para o dia a dia, passeios ao ar livre, almoços e encontros descontraídos.',
    pairsWith:
      'Branco, off-white, jeans, tecidos leves e acessórios dourados ou pedras naturais.',
    image: '/assets/aistudio/Screenshot_20261203_003159_Instagram_02433933.jpg',
    featuredOnHome: true,
  },
  {
    id: 'real-man-02',
    styleName: 'Vinho Bordô Sofisticado',
    title: 'Vinho Bordô Sofisticado',
    category: 'Manicure',
    shapeAndFinish: 'Curta a média oval · Esmaltação cremosa de alto brilho',
    description:
      'Formato oval delicado que alonga visualmente os dedos, com cobertura uniforme e acabamento espelhado.',
    aboutColor:
      'O bordô fechado transmite elegância madura, discrição e presença marcante.',
    curiosity:
      'As tonalidades vinho figuram entre as mais pedidas em todas as estações por unirem intensidade e sobriedade.',
    whenToUse:
      'Excelente para jantares, ambiente corporativo, eventos noturnos e ocasiões formais.',
    pairsWith: 'Preto, bege, alfaiataria clássica e joias prateadas ou douradas.',
    image: '/assets/aistudio/Screenshot_20260903_153801_Photos_f49341f7.jpg',
  },
  {
    id: 'real-man-03',
    styleName: 'Vinho Profundo Longo',
    title: 'Vinho Profundo Longo',
    category: 'Manicure',
    shapeAndFinish: 'Longa quadrada · Esmaltação cremosa uniforme',
    description:
      'Unhas alongadas em formato quadrado bem definido, com bordas simétricas e brilho contínuo.',
    aboutColor:
      'Um vermelho vinho encorpado que comunica personalidade forte, sofisticação e confiança.',
    curiosity:
      'O contraste entre o formato reto e o tom escuro cria uma assinatura visual clássica e imponente.',
    whenToUse:
      'Perfeito para festas, eventos especiais, formaturas e produções noturnas.',
    pairsWith: 'Looks monocromáticos escuros, dourado metálico, seda e anéis estruturados.',
    image: '/assets/aistudio/Screenshot_20261121_204830_Instagram_82953889.jpg',
    featuredOnHome: true,
  },
  {
    id: 'real-man-04',
    styleName: 'Roxo Ameixa Elegante',
    title: 'Roxo Ameixa Elegante',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada arredondada · Esmaltação cremosa',
    description:
      'Acabamento limpo e bem contornado junto às cutículas, valorizando o comprimento natural médio.',
    aboutColor:
      'O ameixa profundo mistura intensidade e mistério com um toque contemporâneo.',
    curiosity:
      'Tons arroxeados escuros funcionam como alternativa sofisticada ao preto tradicional.',
    whenToUse: 'Ótimo para trabalho, reuniões, passeios de fim de tarde e eventos sociais.',
    pairsWith: 'Cinza, branco, verde-esmeralda, turquesa e metais dourados.',
    image: '/assets/aistudio/Screenshot_20260910_221924_Photos_00321289.jpg',
  },
  {
    id: 'real-man-05',
    styleName: 'Vermelho Alaranjado Radiante',
    title: 'Vermelho Alaranjado Radiante',
    category: 'Manicure',
    shapeAndFinish: 'Média a longa quadrada · Esmaltação cremosa luminosa',
    description:
      'Unhas alinhadas em formato quadrado com cobertura lisa, vibrante e acabamento polido.',
    aboutColor:
      'Um vermelho quente com fundo alaranjado que expressa vitalidade, otimismo e charme.',
    curiosity:
      'Variações quentes do vermelho refletem mais luz natural, destacando imediatamente o desenho das mãos.',
    whenToUse: 'Indicado para dias ensolarados, confraternizações, festas e viagens.',
    pairsWith: 'Tons terrosos, verde-oliva, branco, linho natural e acessórios dourados.',
    image: '/assets/aistudio/Screenshot_20260910_221900_Photos_f5f7b383.jpg',
  },
  {
    id: 'real-man-06',
    styleName: 'Menta Pastel Suave',
    title: 'Menta Pastel Suave',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada · Esmaltação cremosa acetinada',
    description:
      'Cobertura clara homogênea sobre unhas médias retas, mantendo visual limpo e contemporâneo.',
    aboutColor:
      'O verde-água pastel transmite frescor, leveza e serenidade em qualquer estação.',
    curiosity:
      'Tons pastel frios oferecem contraste suave sem pesar no visual, funcionando quase como um neutro moderno.',
    whenToUse: 'Ideal para rotina diária, dias quentes, lazer e ambientes criativos.',
    pairsWith: 'Branco, bege claro, prata, jeans claro e peças minimalistas.',
    image: '/assets/aistudio/Screenshot_20260910_221913_Photos_23ecb833.jpg',
    featuredOnHome: true,
  },
  {
    id: 'real-man-07',
    styleName: 'Lavanda Rosado Delicado',
    title: 'Lavanda Rosado Delicado',
    category: 'Manicure',
    shapeAndFinish: 'Curta quadrada arredondada · Esmaltação cremosa suave',
    description:
      'Unhas curtas com cantos suavizados, acabamento delicado e aspecto extremamente cuidado.',
    aboutColor:
      'O lilás leitoso levemente rosado evoca suavidade, romantismo e limpeza visual.',
    curiosity:
      'Esmaltes claros em unhas curtas ajudam a manter a aparência alinhada por mais dias no cotidiano.',
    whenToUse: 'Perfeito para trabalho, dia a dia, eventos diurnos e ocasiões discretas.',
    pairsWith: 'Jeans, tons neutros, rosa claro, dourado fino ou prata delicada.',
    image: '/assets/aistudio/Screenshot_20260910_221815_Photos_ad18f0ba.jpg',
  },
  {
    id: 'real-man-08',
    styleName: 'Azul Noite Cintilante',
    title: 'Azul Noite Cintilante',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada · Acabamento perolado com microbrilho',
    description:
      'Esmaltação escura com partículas cintilantes sutis que revelam reflexos profundos conforme a luz.',
    aboutColor:
      'O azul-marinho metálico une sofisticação noturna com um toque moderno e misterioso.',
    curiosity:
      'O microbrilho incorporado ao esmalte cria profundidade visual sem perder a elegância discreta.',
    whenToUse: 'Excelente para noites especiais, jantares, eventos e produções de inverno.',
    pairsWith: 'Preto, marinho, prata, dourado escovado e tecidos estruturados.',
    image: '/assets/aistudio/Screenshot_20250708_133830_Instagram_f820fd99.jpg',
  },
  {
    id: 'real-man-09',
    styleName: 'Degradê Harmônico em Azuis',
    title: 'Degradê Harmônico em Azuis',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada · Esmaltação em paleta degradê',
    description:
      'Composição criativa combinando branco perolado no polegar e quatro nuances de azul em sequência harmônica.',
    aboutColor:
      'A transição do azul-celeste ao cobalto traz leveza, personalidade criativa e frescor visual.',
    curiosity:
      'A combinação de tonalidades da mesma família de cor cria dinamismo mantendo total equilíbrio estético.',
    whenToUse:
      'Ótimo para fim de semana, viagens, lazer e momentos em que se busca um toque criativo.',
    pairsWith: 'Branco, jeans, prata, roupas casuais e acessórios modernos.',
    image: '/assets/aistudio/Screenshot_20260716_134253_Instagram_1c0cce71.jpg',
  },
  {
    id: 'real-man-10',
    styleName: 'Vermelho Clássico Espelhado',
    title: 'Vermelho Clássico Espelhado',
    category: 'Manicure',
    shapeAndFinish: 'Curta a média quadrada arredondada · Esmaltação cremosa de alto brilho',
    description:
      'Contorno preciso junto às cutículas e superfície lisa com reflexo luminoso uniforme.',
    aboutColor:
      'O vermelho puro transmite segurança, elegância atemporal e feminilidade marcante.',
    curiosity:
      'Tons avermelhados são ícones históricos da esmaltação e nunca saem de tendência.',
    whenToUse: 'Versátil para encontros, festas, trabalho e ocasiões especiais.',
    pairsWith: 'Preto, branco, nude, alfaiataria e acessórios dourados.',
    image: '/assets/aistudio/Screenshot_20260131_115056_Instagram_3f9ba230.jpg',
    featuredOnHome: true,
  },
  {
    id: 'real-man-11',
    styleName: 'Grafite Urbano Intenso',
    title: 'Grafite Urbano Intenso',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada · Esmaltação cremosa espelhada',
    description:
      'Unhas médias retas com cobertura escura sólida, brilho limpo e acabamento uniforme.',
    aboutColor:
      'O cinza chumbo profundo representa estilo moderno, elegância urbana e atitude discreta.',
    curiosity:
      'O grafite entrega a força visual dos tons escuros com mais suavidade que o preto absoluto.',
    whenToUse:
      'Perfeito para rotina profissional, eventos noturnos e produções contemporâneas.',
    pairsWith: 'Bege, branco, couro, prata, ouro velho e tons terrosos.',
    image: '/assets/aistudio/Screenshot_20260910_221941_Photos_5b853517.jpg',
  },
  {
    id: 'real-man-12',
    styleName: 'Azul Cobalto Vibrante',
    title: 'Azul Cobalto Vibrante',
    category: 'Manicure',
    shapeAndFinish: 'Curta a média quadrada · Esmaltação cremosa intensa',
    description:
      'Formato prático com laterais retas e cor saturada uniforme do centro às pontas.',
    aboutColor:
      'O azul bic vibrante transmite autenticidade, energia e modernidade imediata.',
    curiosity:
      'Conhecido como azul cobalto, esse tom cria contraste marcante com alianças e metais quentes.',
    whenToUse: 'Ideal para o dia a dia estiloso, encontros e eventos casuais.',
    pairsWith: 'Branco, preto, caramelo, dourado e peças de corte limpo.',
    image: '/assets/aistudio/Screenshot_20260701_084105_Instagram_de2395e3.jpg',
  },
  {
    id: 'real-man-13',
    styleName: 'Cinza Lavanda Minimalista',
    title: 'Cinza Lavanda Minimalista',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada · Esmaltação cremosa suave',
    description:
      'Acabamento cremoso homogêneo com contorno delicado, realçando o formato quadrado natural.',
    aboutColor:
      'Um cinza médio com leve fundo frio arroxeado que transmite calma, elegância e neutralidade chique.',
    curiosity:
      'Subtons acinzentados suavizam a transição entre o clássico nude e os tons coloridos.',
    whenToUse: 'Muito bem-vindo no trabalho, reuniões e no dia a dia elegante.',
    pairsWith: 'Rosa claro, branco, cinza, prata e acessórios minimalistas.',
    image: '/assets/aistudio/Screenshot_20260305_095425_Instagram_b63f92b3.jpg',
  },
  {
    id: 'real-man-14',
    styleName: 'Vermelho Vivo Atemporal',
    title: 'Vermelho Vivo Atemporal',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada arredondada · Esmaltação cremosa brilhante',
    description:
      'Pontas equilibradas e cobertura intensa com brilho contínuo em toda a extensão da unha.',
    aboutColor:
      'Um vermelho aberto e luminoso que expressa charme clássico e presença confiante.',
    curiosity:
      'Em contraste com ambientes naturais ou peças neutras, o vermelho vivo torna-se o ponto focal das mãos.',
    whenToUse: 'Excelente para eventos diurnos, celebrações, trabalho e encontros.',
    pairsWith: 'Verde-folha, off-white, preto, dourado e aço prateado.',
    image: '/assets/aistudio/Screenshot_20260203_115348_Instagram_c35ef5f1.jpg',
  },
  {
    id: 'real-man-15',
    styleName: 'Pink Magenta Vibrante',
    title: 'Pink Magenta Vibrante',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada arredondada · Esmaltação cremosa brilhante',
    description:
      'Esmaltação bem contornada com acabamento liso e cor intensa de alta cobertura.',
    aboutColor:
      'O magenta fechado une o frescor do rosa à intensidade dos tons cereja, transmitindo alegria e sofisticação.',
    curiosity:
      'Cores cereja e magenta valorizam o contraste natural da pele sem perder a elegância.',
    whenToUse: 'Ótimo para festas, passeios, almoços especiais e produções alegres.',
    pairsWith: 'Turquesa, branco, preto, verde-esmeralda e acessórios dourados.',
    image: '/assets/gallery/real_magenta_anita.jpg',
  },
  {
    id: 'real-man-16',
    styleName: 'Terracota Sofisticado',
    title: 'Terracota Sofisticado',
    category: 'Manicure',
    shapeAndFinish: 'Média quadrada · Esmaltação cremosa acolhedora',
    description:
      'Formato quadrado elegante com esmaltação cremosa uniforme em nuance terrosa refinada.',
    aboutColor:
      'O tom telha queimado transmite elegância acolhedora, naturalidade e requinte clássico.',
    curiosity:
      'Nuances terracota harmonizam especialmente bem com pérolas e metais dourados.',
    whenToUse: 'Ideal para eventos diurnos, jantares, outono-inverno e ocasiões sociais.',
    pairsWith: 'Pérolas, creme, bege, marrom, linho e ouro amarelo.',
    image: '/assets/gallery/real_terracota_perolas.jpg',
  },
  {
    id: 'real-ped-01',
    styleName: 'Branco Leitoso Natural',
    title: 'Branco Leitoso Natural',
    category: 'Pedicure',
    shapeAndFinish: 'Curta quadrada · Esmaltação branca suave',
    description:
      'Unhas dos pés alinhadas em corte reto anatômico com esmaltação branca cremosa leve e acabamento limpo.',
    aboutColor:
      'O branco suave comunica higiene, frescor, delicadeza e naturalidade nos pés.',
    curiosity:
      'Tons brancos leitosos destacam ainda mais os pés em sandálias abertas e ambientes de praia.',
    whenToUse: 'Perfeito para o dia a dia, verão, praia, viagens e uso constante.',
    pairsWith: 'Rasteirinhas, sandálias claras, anéis prateados de pé e roupas leves.',
    image: '/assets/aistudio/Screenshot_20260812_234621_Instagram_01bf8635.jpg',
    featuredOnHome: true,
  },
  {
    id: 'real-ped-02',
    styleName: 'Véu Translúcido Delicado',
    title: 'Véu Translúcido Delicado',
    category: 'Pedicure',
    shapeAndFinish: 'Curta quadrada · Esmaltação translúcida natural',
    description:
      'Corte reto cuidadoso com cutículas alinhadas e camada translúcida suave que valoriza o aspecto saudável da unha.',
    aboutColor:
      'A transparência levemente esbranquiçada transmite limpeza absoluta, discrição e cuidado clássico.',
    curiosity:
      'Acabamentos translúcidos preservam a aparência natural das unhas com um toque sutil de brilho.',
    whenToUse:
      'Indicado para qualquer ocasião, do dia a dia a eventos formais com calçados abertos.',
    pairsWith: 'Todos os estilos de calçados, tons neutros e produções minimalistas.',
    image: '/assets/aistudio/Screenshot_20260701_084635_Instagram_15466549.jpg',
  },
];

export interface HealthArticle {
  id: string;
  number: string;
  title: string;
  summary: string;
  readingNote: string;
  sections: {
    heading: string;
    body: string;
  }[];
  tips: string[];
}

export const NAIL_HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'hidratacao-cuticulas',
    number: '01',
    title: 'Hidratação de Cutículas e Proteção da Lâmina',
    summary:
      'Por que manter a região ao redor das unhas nutrida preserva o brilho natural e evita ressecamento ou descamação.',
    readingNote: 'Cuidado preventivo · Mãos e Pés',
    sections: [
      {
        heading: 'A função protetora da cutícula',
        body: 'A cutícula atua como uma barreira natural que protege a matriz da unha contra agressões externas e perda excessiva de umidade. Remoções agressivas podem deixar a região sensibilizada e provocar crescimento irregular.',
      },
      {
        heading: 'Rotina simples de nutrição diária',
        body: 'Aplicar pequenas gotas de óleo vegetal específico ou creme emoliente ao final do dia ajuda a manter a flexibilidade da lâmina ungueal e o aspecto alinhado da esmaltação por mais tempo.',
      },
    ],
    tips: [
      'Prefira hidratantes com absorção leve antes de dormir',
      'Evite puxar pelinhas soltas para não ferir a dobra lateral',
      'Use luvas ao manusear produtos de limpeza doméstica',
    ],
  },
  {
    id: 'biosseguranca-higiene',
    number: '02',
    title: 'Higiene, Organização e Cuidado Individual',
    summary:
      'O que observar em um atendimento seguro e por que a limpeza rigorosa dos instrumentos é indispensável para a saúde estética.',
    readingNote: 'Padrão de segurança · Bem-estar',
    sections: [
      {
        heading: 'Preparo do ambiente e dos materiais',
        body: 'Um cuidado responsável começa antes mesmo do atendimento: bancadas higienizadas, materiais descartáveis utilizados de forma única e instrumentos devidamente esterilizados preservam a integridade da pele e das unhas.',
      },
      {
        heading: 'Atenção à sensibilidade de cada cliente',
        body: 'Observar sinais como vermelhidão, descolamento ou fragilidade excessiva permite adaptar a técnica utilizada e respeitar o tempo natural de recuperação da unha.',
      },
    ],
    tips: [
      'Materiais porosos, como lixas e palitos, devem ser individuais',
      'Observe sempre a limpeza das superfícies de apoio',
      'Comunique qualquer desconforto ou sensibilidade logo no início',
    ],
  },
  {
    id: 'fortalecimento-natural',
    number: '03',
    title: 'Hábitos para Unhas Mais Resistentes no Dia a Dia',
    summary:
      'Pequenas mudanças na forma de lixar, remover o esmalte e proteger as mãos que evitam quebras frequentes.',
    readingNote: 'Rotina diária · Prevenção',
    sections: [
      {
        heading: 'Lixamento suave em direção única',
        body: 'Movimentos bruscos de vai e vem geram microfissuras na ponta da unha. Lixar suavemente em um sentido contínuo sela a borda livre e reduz o risco de lascar.',
      },
      {
        heading: 'Remoção gentil da esmaltação',
        body: 'Removedores sem excesso de agentes agressivos evitam o aspecto esbranquiçado e ressecado após a retirada do esmalte, preparando melhor a unha para o próximo ciclo.',
      },
    ],
    tips: [
      'Evite usar as unhas como alavanca para abrir embalagens',
      'Intercale períodos de hidratação intensa entre esmaltações',
      'Mantenha o comprimento compatível com a sua rotina manual',
    ],
  },
  {
    id: 'pausa-spa-reflexologia',
    number: '04',
    title: 'O Papel do Spa dos Pés e da Reflexologia no Descanso',
    summary:
      'Como cuidados dedicados aos pés auxiliam na sensação de leveza, hidratação plantar e desaceleração da rotina.',
    readingNote: 'Pés & Relaxamento · Equilíbrio',
    sections: [
      {
        heading: 'Alívio após longos períodos em pé',
        body: 'Os pés sustentam todo o peso corporal ao longo do dia. A combinação de água morna, esfoliação suave e hidratação devolve maciez a áreas naturalmente mais secas, como os calcanhares.',
      },
      {
        heading: 'Respiração e toque pausado',
        body: 'Durante a reflexologia, o estímulo manual contínuo convida o corpo a desacelerar, favorecendo o relaxamento muscular e o bem-estar geral.',
      },
    ],
    tips: [
      'Seque cuidadosamente entre os dedos após o banho',
      'Aplique creme hidratante específico nos pés antes de calçar meias de algodão',
      'Reserve momentos regulares de descanso sem pressa',
    ],
  },
];

export const DAILY_CHECKLIST_ITEMS = [
  'Hidratar mãos, cutículas e pés ao final do dia',
  'Secar bem os pés e espaços entre os dedos após o banho',
  'Utilizar luvas ao lidar com detergentes e água em excesso',
  'Evitar cortar ou puxar cutículas ressecadas em casa',
  'Lixar as pontas suavemente para prevenir lascas e quebras',
];

export const OFFICIAL_CONTACT = {
  whatsappDisplay: '(11) 94589-4996',
  whatsappDigits: '5511945894996',
  whatsappUrl: 'https://wa.me/5511945894996',
  instagramHandle: '@unhascomlucy',
  instagramUrl: 'https://www.instagram.com/unhascomlucy?gwpx=dGp5ejR2dnY1b2xp',
} as const;

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  if (!cleanDigits) {
    return `https://api.whatsapp.com/send?text=${encoded}`;
  }
  return `https://wa.me/${cleanDigits}?text=${encoded}`;
}
