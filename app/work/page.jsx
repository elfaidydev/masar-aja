import RouteView, { titleOf } from '../../components/RouteView';

export const metadata = { title: titleOf('/work') };

export default function Page() {
  return <RouteView path="/work" />;
}
