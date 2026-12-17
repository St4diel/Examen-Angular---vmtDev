export interface Categoria {
  id: number;
  name: string;
}

export interface Producto {
  id: number;
  category_id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_path: string | null;
  image_url: string | null;
  active: boolean;
}
