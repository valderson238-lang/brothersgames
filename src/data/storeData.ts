export type ProductCategory = 'ps5' | 'ps4' | 'xbox360' | 'acessorios';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  categoryLabel: string;
  condition: string;
  cashPrice: number;
  installmentCount: number;
  installmentPrice: number;
  installmentTotalNote: string;
  supportsDiscDriveAddon?: boolean;
  discDriveAddonPrice?: number;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
}

export const STORE_INFO = {
  name: 'Brothers Games',
  tagline: 'Jogatina Garantida!',
  quote: 'Aqui na Brothers Games a Jogatina é garantida com qualidade, procedência e aquele preço de Brother!',
  phoneDisplay: '(27) 99906-8773',
  whatsappNumber: '5527999068773',
  whatsappUrl: 'https://wa.me/5527999068773',
  instagramHandle: '@brothersgames.oficial',
  instagramUrl: 'https://www.instagram.com/brothersgames.oficial?evlk=MWgydDR0bWN0dHBjYw==',
  linktreeUrl: 'https://tr.ee/NeZRi0sy3z',
  mapsUrl: 'https://maps.app.goo.gl/prgCPaNnZedgZeeJA?g_st=ac',
  addressLine: 'Rua Fritz Von Lutzow, 406 — Centro',
  cityState: 'Baixo Guandu - ES',
  logoImage: '/assets/aistudio/778291831_18117536452902159_6585744440713125991_n_5c20be63.jpg',
  locationFlyerImage: '/assets/aistudio/Localiza__o_da_nossa_loja_aqui_na_Cidade_de_Baixo_Guandu_ES_JPG__b983a654.jpg',
  storeInteriorCounterImage: '/assets/aistudio/unnamed__9__3a1f7553.webp',
  storeInteriorShelvesImage: '/assets/aistudio/unnamed__8__0ffc1446.webp',
};

export const PRODUCTS: Product[] = [
  {
    id: 'ps5-fat-leitor',
    name: 'PlayStation 5 FAT com Leitor',
    brand: 'Sony PlayStation',
    category: 'ps5',
    categoryLabel: 'PlayStation 5',
    condition: 'Seminovo Revisado',
    cashPrice: 2990,
    installmentCount: 12,
    installmentPrice: 288,
    installmentTotalNote: '12x de R$ 288,00 no cartão',
    description:
      'Console PlayStation 5 versão FAT equipado com leitor de disco Blu-ray 4K. Higienizado, testado na bancada e pronto para rodar jogos em mídia física e digital.',
    specs: [
      'SSD ultra-rápido de 825GB',
      'Leitor de mídia física integrado',
      'Controle DualSense original incluso',
      'Garantia e procedência Brothers Games',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160439_Instagram_abefb8aa.jpg',
    imageAlt: 'Catálogo PlayStation 5 FAT com leitor na Brothers Games',
  },
  {
    id: 'ps5-slim-digital',
    name: 'PlayStation 5 Slim Digital',
    brand: 'Sony PlayStation',
    category: 'ps5',
    categoryLabel: 'PlayStation 5',
    condition: 'Seminovo Revisado',
    cashPrice: 3190,
    installmentCount: 12,
    installmentPrice: 307,
    installmentTotalNote: '12x de R$ 307,00 no cartão',
    supportsDiscDriveAddon: true,
    discDriveAddonPrice: 650,
    description:
      'Design compacto Slim em ótimo estado de conservação. Possibilidade de adicionar o leitor de disco original na loja por mais R$ 650,00.',
    specs: [
      'Armazenamento SSD de 1TB',
      'Design Slim mais compacto e silencioso',
      'Compatível com leitor de disco acoplável (+ R$ 650,00)',
      'Acompanha controle DualSense e cabos originais',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160439_Instagram_abefb8aa.jpg',
    imageAlt: 'PlayStation 5 Slim Digital disponível na Brothers Games',
  },
  {
    id: 'ps5-slim-1tb-leitor',
    name: 'PlayStation 5 Slim 1TB com Leitor',
    brand: 'Sony PlayStation',
    category: 'ps5',
    categoryLabel: 'PlayStation 5',
    condition: 'Seminovo Revisado',
    cashPrice: 3690,
    installmentCount: 12,
    installmentPrice: 355,
    installmentTotalNote: '12x de R$ 355,00 no cartão',
    description:
      'Versão completa do PS5 Slim com 1TB de SSD e leitor de disco já instalado. Ideal para quem coleciona mídia física e quer máximo espaço.',
    specs: [
      'SSD interno de 1TB de alta velocidade',
      'Leitor de disco Ultra HD Blu-ray instalado',
      'Ray Tracing e até 120fps em títulos compatíveis',
      'Testado completo em nossa assistência',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160439_Instagram_abefb8aa.jpg',
    imageAlt: 'PlayStation 5 Slim 1TB com leitor na Brothers Games',
  },
  {
    id: 'ps5-slim-lacrado-bundle',
    name: 'PlayStation 5 Slim 825GB + 2 Jogos',
    brand: 'Sony PlayStation',
    category: 'ps5',
    categoryLabel: 'PlayStation 5',
    condition: 'Novo Lacrado',
    cashPrice: 3890,
    installmentCount: 12,
    installmentPrice: 375,
    installmentTotalNote: '12x de R$ 375,00 no cartão',
    supportsDiscDriveAddon: true,
    discDriveAddonPrice: 650,
    description:
      'Console novo lacrado de fábrica com 2 jogos inclusos (Returnal e Ratchet & Clank). Opção de acrescentar leitor de disco por R$ 650,00.',
    specs: [
      'Aparelho 100% novo, caixa lacrada de fábrica',
      'Inclui 2 jogos oficiais PlayStation',
      'Suporte ao leitor de disco modular (+ R$ 650,00)',
      'Garantia oficial de procedência',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160439_Instagram_abefb8aa.jpg',
    imageAlt: 'PlayStation 5 Slim 825GB com 2 jogos novo lacrado na Brothers Games',
  },
  {
    id: 'ps4-fat-500gb',
    name: 'PlayStation 4 FAT 500GB',
    brand: 'Sony PlayStation',
    category: 'ps4',
    categoryLabel: 'PlayStation 4',
    condition: 'Seminovo Revisado',
    cashPrice: 1500,
    installmentCount: 12,
    installmentPrice: 145.83,
    installmentTotalNote: 'R$ 1.750,00 em até 12x sem juros',
    description:
      'A porta de entrada perfeita para os grandes exclusivos da Sony. Aparelho revisado, troca de pasta térmica em dia e funcionamento silencioso.',
    specs: [
      'HD de 500GB pronto para uso',
      'Leitor de mídia física funcionando perfeitamente',
      'Acompanha controle DualShock 4 + cabos',
      'Valor parcelado: R$ 1.750,00 em até 12x sem juros',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160418_Instagram_8a9eef11.jpg',
    imageAlt: 'PlayStation 4 FAT 500GB seminovo na Brothers Games',
  },
  {
    id: 'ps4-slim-500gb',
    name: 'PlayStation 4 Slim 500GB',
    brand: 'Sony PlayStation',
    category: 'ps4',
    categoryLabel: 'PlayStation 4',
    condition: 'Seminovo Revisado',
    cashPrice: 1600,
    installmentCount: 12,
    installmentPrice: 154.17,
    installmentTotalNote: 'R$ 1.850,00 em até 12x sem juros',
    description:
      'Modelo Slim econômico, leve e silencioso. Revisado ponto a ponto pela nossa equipe técnica para garantir jogatina sem dor de cabeça.',
    specs: [
      'Chassi Slim compacto de baixo consumo',
      'Armazenamento de 500GB',
      'Controle DualShock 4 sem fio revisado',
      'Valor parcelado: R$ 1.850,00 em até 12x sem juros',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160418_Instagram_8a9eef11.jpg',
    imageAlt: 'PlayStation 4 Slim 500GB seminovo na Brothers Games',
  },
  {
    id: 'ps4-slim-1tb',
    name: 'PlayStation 4 Slim 1 Tera',
    brand: 'Sony PlayStation',
    category: 'ps4',
    categoryLabel: 'PlayStation 4',
    condition: 'Seminovo Revisado',
    cashPrice: 1800,
    installmentCount: 12,
    installmentPrice: 173.33,
    installmentTotalNote: 'R$ 2.080,00 em até 12x sem juros',
    description:
      'O dobro de espaço para instalar seus jogos favoritos sem precisar ficar desinstalando títulos. Excelente estado visual e térmico.',
    specs: [
      'Armazenamento amplo de 1TB (1.000GB)',
      'Suporte HDR para cores mais vivas',
      'Controle DualShock 4 original + cabos completos',
      'Valor parcelado: R$ 2.080,00 em até 12x sem juros',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160418_Instagram_8a9eef11.jpg',
    imageAlt: 'PlayStation 4 Slim 1TB seminovo na Brothers Games',
  },
  {
    id: 'xbox-360-desbloqueado',
    name: 'Xbox 360 Desbloqueado',
    brand: 'Microsoft Xbox',
    category: 'xbox360',
    categoryLabel: 'Xbox 360',
    condition: 'Seminovo Revisado',
    cashPrice: 1000,
    installmentCount: 12,
    installmentPrice: 105,
    installmentTotalNote: '12x de R$ 105,00 no cartão',
    description:
      'Clássico absoluto pronto para a diversão em família ou com os amigos. Aparelho desbloqueado, revisado e testado na loja.',
    specs: [
      'Sistema desbloqueado e revisado na bancada',
      'Acompanha controle e cabos de ligação',
      'Compatível com sensor Kinect (consulte disponibilidade)',
      'Ótimo custo-benefício com preço de brother',
    ],
    image: '/assets/aistudio/Screenshot_20261126_160516_Instagram_7a56da4d.jpg',
    imageAlt: 'Xbox 360 Desbloqueado na Brothers Games',
  },
  {
    id: 'acervo-jogos-fisicos',
    name: 'Jogos Físicos PS5, PS4, PS3 e Switch',
    brand: 'Acervo da Loja',
    category: 'acessorios',
    categoryLabel: 'Jogos e Mídia Física',
    condition: 'Novos e Seminovos',
    cashPrice: 80,
    installmentCount: 3,
    installmentPrice: 29,
    installmentTotalNote: 'Valores variam conforme o título',
    description:
      'Grande variedade de jogos em mídia física testados na hora: FIFA / EA FC, God of War, GTA, Spider-Man, Need for Speed, Call of Duty, títulos Nintendo Switch e muito mais.',
    specs: [
      'Mídias testadas sem riscos profundos',
      'Títulos para PS5, PS4, PS3, Xbox e Nintendo Switch',
      'Consulte títulos específicos pelo WhatsApp após montar seu pedido',
      'Aceitamos negociação e avaliação na loja',
    ],
    image: '/assets/aistudio/unnamed__8__0ffc1446.webp',
    imageAlt: 'Estante de jogos físicos PS4, PS3 e Switch na Brothers Games',
  },
  {
    id: 'controles-e-colecionaveis',
    name: 'Controles Originais, Headsets e Colecionáveis',
    brand: 'Acessórios & Geek',
    category: 'acessorios',
    categoryLabel: 'Acessórios & Geek',
    condition: 'Novos na Caixa',
    cashPrice: 180,
    installmentCount: 6,
    installmentPrice: 33,
    installmentTotalNote: 'Consulte modelo desejado',
    description:
      'Controles sem fio para PlayStation e Xbox, headsets gamer, além de action figures de anime (Demon Slayer, One Piece, Dragon Ball) e peças decorativas geeks.',
    specs: [
      'Controles DualSense, DualShock 4 e Xbox sem fio',
      'Headsets gamer confortáveis com microfone',
      'Action figures e itens colecionáveis na estante da loja',
      'Atendimento especializado para escolher o modelo certo',
    ],
    image: '/assets/aistudio/unnamed__9__3a1f7553.webp',
    imageAlt: 'Balcão Brothers Games com headsets, controles e itens colecionáveis',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
