export type Category =
  | 'Denim'
  | 'Jackets'
  | 'Tees'
  | 'Y2K'
  | 'Vintage Sportswear'
  | 'Accessories';

export type Grade = 'A' | 'B' | 'Worn-in';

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
  grade: Grade;
  conditionNote: string;
  price: number;
  era: string;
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
