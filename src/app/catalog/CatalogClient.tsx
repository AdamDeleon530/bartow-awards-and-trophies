'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import CatalogTour from '@/components/catalog/CatalogTour';

export interface Supplier {
  id: string;
  name: string;
  iframe_url: string;
}

export default function CatalogClient({ suppliers }: { suppliers: Supplier[] }) {
  const [active, setActive] = useState(0);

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
              onChange={(e) => setActive(Number(e.target.value))}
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
                onClick={() => setActive(i)}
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

      {/* iframe */}
      <div id="catalog-content" className="flex-1 relative">
        {suppliers.map((s, i) => (
          <iframe
            key={s.id}
            src={s.iframe_url}
            title={s.name}
            className="absolute inset-0 w-full h-full border-0"
            style={{ display: active === i ? 'block' : 'none' }}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
