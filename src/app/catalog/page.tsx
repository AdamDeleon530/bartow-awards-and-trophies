import { fetchCatalogItems, stripHtml } from '@/lib/wordpress';
import CatalogClient, { type Supplier } from './CatalogClient';
import ContactCTA from '@/components/layout/ContactCTA';

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ tab?: string }>;
}) {
  const [wpItems, { tab }] = await Promise.all([fetchCatalogItems(), searchParams]);

  const suppliers: Supplier[] = wpItems
    .filter((item) => item.iframe_url)
    .map((item) => ({
      id: String(item.id),
      name: stripHtml(item.title.rendered),
      iframe_url: item.iframe_url,
    }));

  return (
    <>
      <CatalogClient suppliers={suppliers} initialTab={tab} />
      <ContactCTA />
    </>
  );
}
