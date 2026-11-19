import RouteView, { titleOf } from '../../components/RouteView';

export const metadata = { title: titleOf('/services') };

export default function Page() {
  return <RouteView path="/services" />;
}
