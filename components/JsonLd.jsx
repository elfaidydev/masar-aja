/* يحقن بيانات schema.org كـ JSON-LD (يُهرَّب الرمز < لمنع كسر وسم script) */
export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
