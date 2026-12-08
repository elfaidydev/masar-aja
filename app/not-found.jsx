import RouteView from '../components/RouteView';

/* أي رابط غير موجود يرجع هنا بحالة HTTP 404 الحقيقية، ولا يُفهرس. */
export const metadata = {
  title: 'الصفحة غير متاحة',
  description: 'الصفحة التي تبحث عنها غير متاحة. عد إلى الصفحة الرئيسية لمسار أجا.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <RouteView path="/404" />;
}
