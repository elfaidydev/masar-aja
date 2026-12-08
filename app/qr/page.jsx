import RouteView from '../../components/RouteView';

/* صفحة هبوط كود الـQR: للاستخدام المطبوع فقط، لا تُفهرس ولا تظهر في البحث. */
export const metadata = {
  title: 'بطاقة مسار أجا',
  description: 'بطاقة تواصل مسار أجا: الموقع الإلكتروني وحسابات التواصل والموقع في حائل.',
  robots: { index: false, follow: false },
};

export default function Page() {
  return <RouteView path="/qr" />;
}
