/** All catalogue and checkout money fields use integer US cents. */
export interface Product {
  id: string;
  sku: string;
  name: string;
  title: string;
  category: string;
  price: number;
  cost: number;
  description: string;
  spec: string;
  colors: string[];
  sizes: string[];
}
export interface Bundle {
  id: string;
  name: string;
  items: string[];
  price: number;
  description: string;
}
export interface CartLine {
  id: string;
  key: string;
  variant: Record<string, { color: string; size?: string }>;
  quantity: number;
}
