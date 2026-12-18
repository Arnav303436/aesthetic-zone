export type Category =
  | 'Denim'
  | 'Jackets'
  | 'Tees'
  | 'Y2K'
  | 'Vintage Sportswear'
  | 'Accessories';

export type Edition = 'Limited' | 'Heavyweight' | 'Archive Cut';

export type Size = 'XS' | 'S' | 'M' | 'L' | 'XL' | 'OS';

export interface ProductMeasurements {
  chest?: string;
  length?: string;
  shoulder?: string;
  waist?: string;
  inseam?: string;
  rise?: string;
  dimensions?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: Category;
  size: Size;
  fitNote: string;
  edition: Edition;
  fabricNote: string;
  price: number;
  dropCode: string;
  colorway: string;
  isLatestDrop: boolean;
  images: string[];
  measurements: ProductMeasurements;
  story: string;
  pairsWith: string[];
}

export interface CartItem {
  product: Product;
}
