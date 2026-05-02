import { NextResponse } from "next/server";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export async function GET() {
  const categoriesWithCounts = categories.map((cat) => ({
    ...cat,
    productCount: products.filter((p) => p.categoryId === cat.id).length,
  }));

  return NextResponse.json({
    categories: categoriesWithCounts,
    total: categoriesWithCounts.length,
  });
}
