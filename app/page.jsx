import RouteView, { titleOf } from '../components/RouteView';

export const metadata = { title: titleOf('/') };

export default function Page() {
  return <RouteView path="/" />;
}
