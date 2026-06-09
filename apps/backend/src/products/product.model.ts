export interface Product {
  id: number;
  name: string;
  type: string;
  price: number;
  image: string;
}

export interface ProductQuery {
  type?: string;
  search?: string;
}
