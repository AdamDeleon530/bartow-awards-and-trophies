'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';

export interface Supplier {
  id: string;
  name: string;
  iframe_url: string;
}

export default function CatalogClient({ suppliers }: { suppliers: Supplier[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col" style={{ height: 'calc(100vh - 100px)' }}>
      <div style={{ background: 'var(--navy)' }} className="flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
            <span className="mr-2 whitespace-nowrap hidden sm:block">
              <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Catalog' }]} />
            </span>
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

      <div className="flex-1 relative">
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
