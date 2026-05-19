'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/layout/Breadcrumbs';
import ContactCTA from '@/components/layout/ContactCTA';

const suppliers = [
  { name: 'Polar Camels',       url: 'https://polarcamels.com/?cust=11692&prices=NO' },
  { name: 'Personalized Gifts', url: 'https://premierpersonalizedgifts.com/?cust=11692&prices=NO' },
  { name: 'Sport Awards',       url: 'https://premiersportawards.com/?c=pLDEUDJ_dFpwtvo_iwW2A6mvO&p=N' },
  { name: 'Acrylic Awards',     url: 'https://premieracrylic.com/?c=pLDEUDJ_dFpwtvo_iwW2A6mvO&p=N' },
  { name: 'Airflyte',           url: 'https://airflyte.com/?c=pLDEUDJ_dFpwtvo_iwW2A6mvO&p=N' },
  { name: 'Custom Color',       url: 'https://premiercustomcolor.com/?cust=11692&cust=NO' },
  { name: 'Crystal Awards',     url: 'https://premiercrystal.com/?c=pLDEUDJ_dFpwtvo_iwW2A6mvO&p=N' },
  { name: 'Corporate Awards',   url: 'https://premiercorporateawards.com/?cust=11692&prices=NO' },
  { name: 'Drinkware',          url: 'https://premierdrinkware.com/home?cust=11692&prices=NO' },
];

export default function CatalogPage() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Tab bar + iframe */}
      <div className="flex flex-col" style={{ height: 'calc(100vh - 100px)' }}>
        <div style={{ background: 'var(--navy)' }} className="flex-shrink-0">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1">
              <span className="mr-2 whitespace-nowrap hidden sm:block">
                <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Catalog' }]} />
              </span>
              {suppliers.map((s, i) => (
                <button
                  key={s.name}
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
              key={s.url}
              src={s.url}
              title={s.name}
              className="absolute inset-0 w-full h-full border-0"
              style={{ display: active === i ? 'block' : 'none' }}
              loading="lazy"
            />
          ))}
        </div>
      </div>

      <ContactCTA />
    </>
  );
}
