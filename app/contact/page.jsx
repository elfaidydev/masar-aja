import RouteView, { titleOf } from '../../components/RouteView';

export const metadata = { title: titleOf('/contact') };

export default function Page() {
  return <RouteView path="/contact" />;
}
