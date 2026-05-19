import Link from "next/link";

interface Crumb {
  label: string;
  href?: string;
}

export default function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav className="text-white/40 text-xs flex items-center gap-1">
      {crumbs.map((crumb, i) => (
        <span key={i} className="flex items-center gap-1">
          {i > 0 && <span>/</span>}
          {crumb.href ? (
            <Link href={crumb.href} className="hover:text-white/70 transition-colors">
              {crumb.label}
            </Link>
          ) : (
            <span className="text-white/80">{crumb.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
