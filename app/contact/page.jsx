import RouteView from '../../components/RouteView';
import JsonLd from '../../components/JsonLd';
import { pageMetadata, pageSchema } from '../../lib/seo.js';

export const metadata = pageMetadata('/contact');

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema('/contact')} />
      <RouteView path="/contact" />
    </>
  );
}
