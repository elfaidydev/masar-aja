import RouteView, { titleOf } from '../../components/RouteView';

export const metadata = { title: titleOf('/about') };

export default function Page() {
  return <RouteView path="/about" />;
}
