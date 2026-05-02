import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { products as allProducts } from "@/data/products";

export async function GET(req: NextRequest) {
  const cookieStore = await cookies();
  if (cookieStore.get("admin_auth")?.value !== "1") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const search = searchParams.get("search")?.toLowerCase();

  let filtered = [...allProducts];
  if (category) filtered = filtered.filter((p) => p.categoryId === category);
  if (search) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(search) ||
        p.sku.toLowerCase().includes(search) ||
        p.description.toLowerCase().includes(search)
    );
  }

  return NextResponse.json({ products: filtered, total: filtered.length });
}
