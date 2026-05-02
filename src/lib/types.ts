export interface Product {
  id: string;
  name: string;
  categoryId: string;
  subcategory?: string;
  description: string;
  details?: string;
  sku: string;
  skuVariants?: Array<{ sku: string; size: string; finish?: string }>;
  sizes?: string[];
  finishes?: string[];
  colors?: string[];
  material?: string;
  sports?: string[];
  subjects?: string[];
  imageUrl: string;
  featured: boolean;
  tags: string[];
  source?: string;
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
