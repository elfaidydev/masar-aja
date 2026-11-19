import { routes } from '../lib/pages/index.js';
import Ready from './Ready';

export const titleOf = (path) => {
  const t = routes[path]().match(/data-title="([^"]+)"/)?.[1] || '';
  return path === '/' ? 'مسار أجا — وكالة تسويق متكاملة' : `${t} — مسار أجا`;
};

export default function RouteView({ path }) {
  return (
    <>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: routes[path]() }} />
      <Ready />
    </>
  );
}
