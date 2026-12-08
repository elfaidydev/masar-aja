import RouteView from '../components/RouteView';
import JsonLd from '../components/JsonLd';
import { pageMetadata, pageSchema } from '../lib/seo.js';

export const metadata = pageMetadata('/');

export default function Page() {
  return (
    <>
      <JsonLd data={pageSchema('/')} />
      <RouteView path="/" />
    </>
  );
}
