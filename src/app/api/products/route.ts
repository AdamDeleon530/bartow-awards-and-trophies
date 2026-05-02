import { NextRequest, NextResponse } from "next/server";
import { products } from "@/data/products";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const category = searchParams.get("category");
  const search = searchParams.get("search")?.toLowerCase();
  const featured = searchParams.get("featured");
  const id = searchParams.get("id");
  const tags = searchParams.get("tags")?.split(",").map((t) => t.trim());

  let result = [...products];

  if (id) {
    const product = result.find((p) => p.id === id);
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    return NextResponse.json(product);
  }

  if (category) {
    result = result.filter((p) => p.categoryId === category);
  }

  if (search) {
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search) ||
        p.tags.some((t) => t.toLowerCase().includes(search)) ||
        p.categoryId.toLowerCase().includes(search)
    );
  }

  if (featured === "true") {
    result = result.filter((p) => p.featured);
  }

  if (tags && tags.length > 0) {
    result = result.filter((p) => tags.some((tag) => p.tags.includes(tag)));
  }

  return NextResponse.json({
    products: result,
    total: result.length,
  });
}
