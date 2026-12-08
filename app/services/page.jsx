import RouteView from '../../components/RouteView';
import JsonLd from '../../components/JsonLd';
import { pageMetadata, pageSchema } from '../../lib/seo.js';

export const metadata = pageMetadata('/services');

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema('/services')} />
      <RouteView path="/services" />
    </>
  );
}
