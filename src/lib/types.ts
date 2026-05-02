export interface Product {
  id: string;
  name: string;
  categoryId: string;
  description: string;
  details?: string;
  material?: string;
  sizes?: string[];
  colors?: string[];
  finishes?: string[];
  imageUrl: string;
  featured: boolean;
  tags: string[];
  priceRange?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  icon: string;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
  notes?: string;
}

export interface QuoteRequest {
  items: QuoteItem[];
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  organization?: string;
  message: string;
  eventDate?: string;
}
