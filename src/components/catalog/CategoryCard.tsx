import Link from "next/link";
import Image from "next/image";
import { Category } from "@/lib/types";

interface Props {
  category: Category & { productCount?: number };
}

export default function CategoryCard({ category }: Props) {
  return (
    <Link
      href={`/catalog/${category.slug}`}
      className="group relative overflow-hidden rounded-2xl aspect-[4/3] block card-hover"
    >
      <Image
        src={category.imageUrl}
        alt={category.name}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-500"
        sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl">{category.icon}</span>
          <h3 className="text-white font-semibold text-sm leading-tight">{category.name}</h3>
        </div>
        {category.productCount !== undefined && (
          <p className="text-white/70 text-xs">{category.productCount} products</p>
        )}
      </div>

      {/* Gold border on hover */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-amber-400 transition-colors duration-300 pointer-events-none" />
    </Link>
  );
}
