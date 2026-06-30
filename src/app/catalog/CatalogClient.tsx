'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CatalogTour from '@/components/catalog/CatalogTour';

export interface Supplier {
  id: string;
  name: string;
  iframe_url: string;
}

function toSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export default function CatalogClient({
  suppliers,
  initialTab,
}: {
  suppliers: Supplier[];
  initialTab?: string;
}) {
  const router = useRouter();

  const initialIndex = initialTab
    ? Math.max(0, suppliers.findIndex((s) => toSlug(s.name) === initialTab))
    : 0;

  const [active, setActive] = useState(initialIndex);

  function activate(i: number) {
    setActive(i);
    router.replace(`/catalog?tab=${toSlug(suppliers[i].name)}`, { scroll: false });
  }

  return (
    <div className="flex flex-col" style={{ height: 'calc(100dvh - 64px)' }}>
      <CatalogTour />

      {/* Header bar */}
      <div style={{ background: 'var(--navy)' }} className="flex-shrink-0 px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <div className="hidden sm:block mb-2">
            <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Catalog' }]} />
          </div>

          {/* Mobile: dropdown */}
          <div className="sm:hidden">
            <select
              id="catalog-dropdown"
              value={active}
              onChange={(e) => activate(Number(e.target.value))}
              className="w-full rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-900 bg-white border-0 focus:outline-none"
            >
              {suppliers.map((s, i) => (
                <option key={s.id} value={i}>{s.name}</option>
              ))}
            </select>
          </div>

          {/* Desktop: tab buttons */}
          <div id="catalog-tabs" className="hidden sm:flex items-center gap-1 overflow-x-auto no-scrollbar">
            {suppliers.map((s, i) => (
              <button
                key={s.id}
                onClick={() => activate(i)}
                className="whitespace-nowrap px-4 py-2.5 text-sm font-medium rounded-t transition-colors"
                style={
                  active === i
                    ? { background: 'var(--gold)', color: '#fff' }
                    : { color: 'rgba(255,255,255,0.65)' }
                }
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* catalog content */}
      <div id="catalog-content" className="flex-1 relative">
        {suppliers.map((s, i) => {
          const url = s.iframe_url.replace(/^http:\/\//i, 'https://');
          const isImage = /\.(png|jpe?g|gif|webp|svg)(\?.*)?$/i.test(url);
          const isPdf = /\.pdf(\?.*)?$/i.test(url);

          if (isImage) {
            return (
              <div
                key={s.id}
                className="absolute inset-0 overflow-auto bg-gray-50 flex items-start justify-center p-4"
                style={{ display: active === i ? 'flex' : 'none' }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={s.name} className="max-w-full h-auto shadow-lg" />
              </div>
            );
          }

          if (isPdf) {
            return (
              /* overflow:hidden clips the browser's ~44px PDF toolbar off the top */
              <div
                key={s.id}
                className="absolute inset-0 overflow-hidden"
                style={{ display: active === i ? 'block' : 'none' }}
              >
                <iframe
                  src={url}
                  title={s.name}
                  style={{
                    position: 'absolute',
                    top: '-44px',
                    left: 0,
                    width: '100%',
                    height: 'calc(100% + 44px)',
                    border: 0,
                  }}
                  loading="lazy"
                />
              </div>
            );
          }

          return (
            <iframe
              key={s.id}
              src={url}
              title={s.name}
              className="absolute inset-0 w-full h-full border-0"
              style={{ display: active === i ? 'block' : 'none' }}
              loading="lazy"
            />
          );
        })}
      </div>
    </div>
  );
}
