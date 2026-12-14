import heroBanner from '../assets/images/hero_store_banner_1797218524431.jpg';
import gelConstrutorImg from '../assets/images/product_gel_construtor_1797218525615.jpg';
import cabineLedImg from '../assets/images/product_cabine_led_1797218525205.jpg';
import motorLixadeiraImg from '../assets/images/product_motor_lixadeira_1797218527464.jpg';
import topCoatImg from '../assets/images/product_top_coat_1797218527610.jpg';
import primerAcidoImg from '../assets/images/product_primer_acido_1797218526995.jpg';
import { CategoryId, Product } from '../types/catalog';

export const WHATSAPP_NUMBER = '558596939322';
export const INSTAGRAM_HANDLE = '@storedamanicure';
export const INSTAGRAM_URL = 'https://instagram.com/storedamanicure';
export const HERO_BANNER_IMAGE = './src/assets/images/hero_store_banner_1797218524431.jpg';

export const CATEGORIES: CategoryId[] = [
  'Todos',
  'Géis & Acrílicos',
  'Preparadores',
  'Cabines & Motores',
  'Pincéis & Lixas',
  'Cílios & Sobrancelhas',
  'Acessórios',
];

export const PRODUCTS: Product[] = [
  {
    id: 'gel-construtor-hard-cover',
    sku: 'SDM-GEL-01',
    name: 'Gel Construtor Hard Cover 25g',
    category: 'Géis & Acrílicos',
    price: 54.9,
    badge: 'Mais vendido',
    shortDescription:
      'Gel autonivelante de alta viscosidade para construção, ponto de tensão e curvatura C firme. Baixa sensação térmica na cabine e acabamento natural impecável.',
    specs: ['Peso líquido: 25g', 'Tempo de cura: 60s LED / 120s UV', 'Uso profissional em fibra, molde e tips'],
    variantLabel: 'Escolha a tonalidade',
    image: './src/assets/images/product_gel_construtor_1797218525615.jpg',
    variants: [
      { id: 'nude-rose', label: 'Nude Rosé', swatch: '#D8A39D' },
      { id: 'pink-translucido', label: 'Pink Translúcido', swatch: '#E8B8C2' },
      { id: 'clear-cristal', label: 'Clear Cristal', swatch: '#EAE7EE' },
      { id: 'branco-leitoso', label: 'Branco Leitoso', swatch: '#F6F2EE' },
    ],
  },
  {
    id: 'cabine-led-uv-sun-pro',
    sku: 'SDM-CAB-02',
    name: 'Cabine LED/UV Sun Pro 48W Bivolt',
    category: 'Cabines & Motores',
    price: 189.9,
    badge: 'Mais vendido',
    shortDescription:
      'Cabine profissional com 36 LEDs estrategicamente posicionados sem ponto cego, sensor infravermelho automático, visor digital e modo Low Heat para clientes sensíveis.',
    specs: ['Potência real: 48W Dual LED/UV', 'Temporizador: 10s, 30s, 60s e 99s', 'Base removível magnética · Bivolt'],
    variantLabel: 'Cor & Voltagem',
    image: './src/assets/images/product_cabine_led_1797218525205.jpg',
    variants: [
      { id: 'perola-bivolt', label: 'Branco Pérola · Bivolt', swatch: '#F4F1EC' },
      { id: 'roxo-bivolt', label: 'Roxo Metálico · Bivolt', swatch: '#4B1F73' },
    ],
  },
  {
    id: 'motor-lixadeira-35000-rpm',
    sku: 'SDM-MOT-03',
    name: 'Motor Lixadeira Elétrica 35.000 RPM',
    category: 'Cabines & Motores',
    price: 279.9,
    originalPrice: 329.9,
    badge: 'Oferta',
    shortDescription:
      'Caneta de alto torque silenciosa e sem trepidação, ideal para acabamento fino, remoção segura e cutilagem russa. Acompanha pedal e suporte de bancada.',
    specs: ['Rotação ajustável até 35.000 RPM', 'Função reverso (destros e canhotos)', 'Acompanha kit inicial de brocas'],
    variantLabel: 'Selecione a voltagem',
    image: './src/assets/images/product_motor_lixadeira_1797218527464.jpg',
    variants: [
      { id: '110v-gold', label: '110V · Champagne Gold', swatch: '#D4B67B' },
      { id: '220v-gold', label: '220V · Champagne Gold', swatch: '#D4B67B' },
      { id: '220v-grafite', label: '220V · Grafite Fosco', swatch: '#2D2A33' },
    ],
  },
  {
    id: 'top-coat-diamante-ultra-brilho',
    sku: 'SDM-GEL-04',
    name: 'Top Coat Diamante Ultra Brilho 15ml',
    category: 'Géis & Acrílicos',
    price: 34.9,
    badge: 'Mais vendido',
    shortDescription:
      'Selante sem goma com efeito espelhado de longa duração que não amarela e protege contra riscos e manchas de pigmentos por mais de 30 dias.',
    specs: ['Volume: 15ml · Sem camada de dispersão', 'Secagem em cabine LED/UV: 60s', 'Filtro UV anti-amarelamento'],
    variantLabel: 'Acabamento',
    image: './src/assets/images/product_top_coat_1797218527610.jpg',
    variants: [
      { id: 'cristal-sem-goma', label: 'Cristal Sem Goma', swatch: '#EFEBF5' },
      { id: 'shimmer-ouro', label: 'Shimmer Dourado Fino', swatch: '#DFC174', priceDelta: 4 },
      { id: 'matte-veludo', label: 'Efeito Matte Veludo', swatch: '#B5AEB9' },
    ],
  },
  {
    id: 'primer-acido-aderencia-extrema',
    sku: 'SDM-PRP-05',
    name: 'Primer Ácido Aderência Extrema 15ml',
    category: 'Preparadores',
    price: 29.9,
    badge: 'Mais vendido',
    shortDescription:
      'Promotor de aderência formulado especialmente para lâminas oleosas ou com histórico de descolamento. Garante máxima fixação em gel, fibra e acrílico.',
    specs: ['Volume: 15ml · Secagem ao ar', 'Evaporação rápida sem cabine', 'Pincel de precisão anti-excesso'],
    variantLabel: 'Apresentação',
    image: './src/assets/images/product_primer_acido_1797218526995.jpg',
    variants: [
      { id: 'unitario-15ml', label: 'Frasco 15ml' },
      { id: 'kit-duplo', label: 'Kit Duplo (2x 15ml)', priceDelta: 24 },
    ],
  },
  {
    id: 'po-acrilico-profissional-30g',
    sku: 'SDM-ACR-06',
    name: 'Pó Acrílico Profissional Ultra Fino 30g',
    category: 'Géis & Acrílicos',
    price: 46.9,
    shortDescription:
      'Polímero micronizado de fácil modelagem que não forma bolhas e oferece controle total na formação da pérola para estrutura esculpida e baby boomer.',
    specs: ['Peso líquido: 30g', 'Textura ultra fina autonivelante', 'Alta resistência a impactos'],
    variantLabel: 'Escolha a cor',
    artwork: 'acrylic-powder',
    variants: [
      { id: 'cover-pink', label: 'Cover Pink', swatch: '#DFA6A8' },
      { id: 'clear', label: 'Clear Transparente', swatch: '#EAE7F0' },
      { id: 'ultra-white', label: 'Ultra White', swatch: '#FFFFFF' },
    ],
  },
  {
    id: 'monomer-liquido-baixo-odor',
    sku: 'SDM-ACR-07',
    name: 'Monomer Líquido Acrílico Baixo Odor',
    category: 'Géis & Acrílicos',
    price: 58.9,
    originalPrice: 69.9,
    badge: 'Oferta',
    shortDescription:
      'Fórmula EMA profissional com estabilizadores UV que evitam amarelamento e proporcionam tempo ideal de esculpir com odor reduzido no estúdio.',
    specs: ['Fórmula EMA livre de MMA', 'Proteção UV integrada', 'Frasco âmbar com vedação hermética'],
    variantLabel: 'Escolha o volume',
    artwork: 'monomer',
    variants: [
      { id: '120ml', label: '120ml' },
      { id: '240ml', label: '240ml (Econômico)', priceDelta: 38 },
    ],
  },
  {
    id: 'desidratador-ph-regulador',
    sku: 'SDM-PRP-08',
    name: 'Desidratador PH Regulador Nail Prep',
    category: 'Preparadores',
    price: 26.9,
    shortDescription:
      'Remove a umidade e a oleosidade superficial da lâmina ungueal em segundos, equilibrando o pH natural antes da aplicação do primer.',
    specs: ['Ação instantânea sem ressecar', 'Indispensável na preparação técnica', 'Compatível com todos os sistemas'],
    variantLabel: 'Formato',
    artwork: 'dehydrator',
    variants: [
      { id: 'frasco-15ml', label: 'Pincel 15ml' },
      { id: 'spray-100ml', label: 'Spray 100ml', priceDelta: 13 },
    ],
  },
  {
    id: 'oleo-cuticulas-botanical',
    sku: 'SDM-PRP-09',
    name: 'Óleo de Cutículas Hidratante Botanical',
    category: 'Preparadores',
    price: 19.9,
    originalPrice: 25.9,
    badge: 'Oferta',
    shortDescription:
      'Blend de óleos vegetais com Vitamina E para finalizar o atendimento com brilho acetinado, toque seco e hidratação intensa sem deixar aspecto gorduroso.',
    specs: ['Volume: 15ml · Conta-gotas de vidro', 'Enriquecido com Vitamina E', 'Ideal para fotos finais de portfólio'],
    variantLabel: 'Fragrância',
    artwork: 'cuticle-oil',
    variants: [
      { id: 'lavanda', label: 'Lavanda Francesa', swatch: '#9E7BB5' },
      { id: 'pessego', label: 'Pêssego Suave', swatch: '#F0B699' },
      { id: 'amendoas', label: 'Amêndoas Doces', swatch: '#DFC592' },
    ],
  },
  {
    id: 'coletor-sugador-po-80w',
    sku: 'SDM-CAB-10',
    name: 'Coletor Sugador de Pó Profissional 80W',
    category: 'Cabines & Motores',
    price: 164.9,
    shortDescription:
      'Alta potência de sucção com filtro lavável reutilizável e design ergonômico que serve como apoio confortável para as mãos da cliente durante o lixamento.',
    specs: ['Potência: 80W com baixa emissão sonora', 'Filtro HEPA lavável acoplado', 'Corpo branco com grade metálica'],
    variantLabel: 'Selecione a voltagem',
    artwork: 'dust-collector',
    variants: [
      { id: '110v', label: '110V' },
      { id: '220v', label: '220V' },
    ],
  },
  {
    id: 'pincel-kolinsky-acrilico',
    sku: 'SDM-PIN-11',
    name: 'Pincel Kolinsky 100% Natural para Acrílico',
    category: 'Pincéis & Lixas',
    price: 89.9,
    badge: 'Mais vendido',
    shortDescription:
      'Cerdas naturais Kolinsky selecionadas com ponta oval de precisão cirúrgica, retenção equilibrada de monomer e cabo metálico equilibrado com tampa protetora.',
    specs: ['Cerdas 100% naturais Kolinsky', 'Cabo ergonômico roxo e dourado', 'Acompanha tampa protetora metálica'],
    variantLabel: 'Numeração da cerda',
    artwork: 'kolinsky-brush',
    variants: [
      { id: 'n8', label: 'Nº 8 (Precisão)' },
      { id: 'n10', label: 'Nº 10 (Clássico)', priceDelta: 10 },
      { id: 'n12', label: 'Nº 12 (Agilidade)', priceDelta: 20 },
    ],
  },
  {
    id: 'kit-lixas-bumerangue-lavaveis',
    sku: 'SDM-PIN-12',
    name: 'Kit Lixas Bumerangue Laváveis 100/180',
    category: 'Pincéis & Lixas',
    price: 22.9,
    originalPrice: 29.9,
    badge: 'Oferta',
    shortDescription:
      'Lixas de alta durabilidade com núcleo reforçado e dupla gramatura (100 para estrutura e 180 para nivelamento suave). Podem ser higienizadas entre atendimentos.',
    specs: ['Gramatura dupla 100/180', 'Formato anatômico bumerangue', 'Alta abrasividade sem esfarelar'],
    variantLabel: 'Quantidade do kit',
    artwork: 'nail-files',
    variants: [
      { id: 'kit-5', label: 'Kit com 5 unidades' },
      { id: 'kit-10', label: 'Kit com 10 unidades', priceDelta: 17 },
    ],
  },
  {
    id: 'cilios-volume-brasileiro-y',
    sku: 'SDM-CIL-13',
    name: 'Cílios Fio a Fio Volume Brasileiro Y',
    category: 'Cílios & Sobrancelhas',
    price: 36.9,
    badge: 'Mais vendido',
    shortDescription:
      'Fios tecnológicos em formato Y com acabamento preto fosco acetinado, ultra leves e fáceis de retirar do chicote sem perder a curvatura.',
    specs: ['Estojo Mix 8mm ao 14mm · 12 fileiras', 'Espessura 0.07 super macia', 'Retenção prolongada na cola'],
    variantLabel: 'Curvatura',
    artwork: 'lash-tray',
    variants: [
      { id: 'curvatura-d', label: 'Curvatura D · Mix 8–14mm' },
      { id: 'curvatura-c', label: 'Curvatura C · Mix 8–14mm' },
    ],
  },
  {
    id: 'henna-profissional-sobrancelhas',
    sku: 'SDM-CIL-14',
    name: 'Henna Profissional para Sobrancelhas',
    category: 'Cílios & Sobrancelhas',
    price: 38.9,
    shortDescription:
      'Pigmentação uniforme com efeito ombré natural e fixação prolongada na pele e nos fios. Acompanha fixador de 15ml, batoque e espátula dosadora.',
    specs: ['Rende até 35 aplicações', 'Livre de chumbo e amônia', 'Tempo de ação rápido: 10 a 20 min'],
    variantLabel: 'Tonalidade',
    artwork: 'brow-henna',
    variants: [
      { id: 'castanho-medio', label: 'Castanho Médio', swatch: '#6F4E37' },
      { id: 'castanho-escuro', label: 'Castanho Escuro', swatch: '#432C1E' },
      { id: 'preto-intenso', label: 'Preto Intenso', swatch: '#1F1B1D' },
    ],
  },
  {
    id: 'fibra-de-vidro-seda-rolo',
    sku: 'SDM-ACE-15',
    name: 'Fibra de Vidro Fio a Fio Seda em Rolo',
    category: 'Acessórios',
    price: 27.9,
    originalPrice: 34.9,
    badge: 'Oferta',
    shortDescription:
      'Fios selecionados de seda ultra finos que abrem em leque com facilidade, absorvem o gel rapidamente e desaparecem completamente após a camada base.',
    specs: ['Fios macios que não pinicam', 'Alta transparência após hidratação', 'Embalagem protetora contra poeira'],
    variantLabel: 'Comprimento do rolo',
    artwork: 'fiberglass',
    variants: [
      { id: '2-metros', label: 'Rolo 2 metros' },
      { id: '5-metros', label: 'Rolo 5 metros (Salão)', priceDelta: 27 },
    ],
  },
  {
    id: 'presilha-curvatura-c-inox',
    sku: 'SDM-ACE-16',
    name: 'Presilha Curvatura C em Inox (Kit 6 un.)',
    category: 'Acessórios',
    price: 32.9,
    shortDescription:
      'Presilhas em aço inoxidável autoclavável com pressão calibrada para marcar e sustentar a curvatura C perfeita sem deformar o alongamento.',
    specs: ['Kit com 6 unidades de 31mm', 'Aço inox resistente à esterilização', 'Abertura macia e firmeza precisa'],
    variantLabel: 'Acabamento metálico',
    artwork: 'pinch-clips',
    variants: [
      { id: 'dourado', label: 'Dourado Escovado', swatch: '#D4AF37' },
      { id: 'prata', label: 'Prata Inox', swatch: '#C9CDD4' },
    ],
  },
];
