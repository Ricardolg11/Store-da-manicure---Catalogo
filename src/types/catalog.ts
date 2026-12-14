export type CategoryId =
  | 'Todos'
  | 'Géis & Acrílicos'
  | 'Preparadores'
  | 'Cabines & Motores'
  | 'Pincéis & Lixas'
  | 'Cílios & Sobrancelhas'
  | 'Acessórios';

export type ProductBadge = 'Mais vendido' | 'Oferta';

export type ArtworkKind =
  | 'acrylic-powder'
  | 'monomer'
  | 'dehydrator'
  | 'cuticle-oil'
  | 'dust-collector'
  | 'kolinsky-brush'
  | 'nail-files'
  | 'lash-tray'
  | 'brow-henna'
  | 'fiberglass'
  | 'pinch-clips';

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta?: number;
  swatch?: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<CategoryId, 'Todos'>;
  price: number;
  originalPrice?: number;
  badge?: ProductBadge;
  shortDescription: string;
  specs: string[];
  variantLabel: string;
  variants: ProductVariant[];
  image?: string;
  artwork?: ArtworkKind;
  sku: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  category: Exclude<CategoryId, 'Todos'>;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  image?: string;
  artwork?: ArtworkKind;
}

export type DeliveryMode = 'Entrega' | 'Retirada na loja';

export type PaymentMethod = 'Pix' | 'Dinheiro' | 'Cartão';

export interface DeliveryAddress {
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
}
