export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "جمعية أقرقاو للتنمية",
    "alternateName": [
      "Association Akarkaou Pour Le Développement",
      "Association Akerkaou"
    ],
    "url": "https://www.akerkaou.org",
    "logo": "https://www.akerkaou.org/hero-bg.jpg",
    "image": "https://www.akerkaou.org/hero-bg.jpg",
    "description": "منظمة مدنية تنموية غير ربحية تسعى للنهوض بدوار أقرقاو وفك العزلة وتأهيل البنية التحتية ودعم التكافل الإنساني بجماعة تامري، عمالة أكادير إداوتنان.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "دوار أقرقاو",
      "addressLocality": "تامري",
      "addressRegion": "أكادير إداوتنان",
      "postalCode": "80000",
      "addressCountry": "MA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "30.6975",
      "longitude": "-9.8286"
    },
    "telephone": "+212666054625",
    "email": "contact@akerkaou.org",
    "sameAs": [
      "https://web.facebook.com/p/%D8%AC%D9%85%D8%B9%D9%8A%D8%A9-%D8%A3%D9%82%D8%B1%D9%82%D8%A7%D9%88-%D9%84%D9%84%D8%AA%D9%86%D9%8A%D8%A9-100081871149550"
    ],
    "knowsAbout": [
      "فك العزلة وتأهيل المسالك القروية",
      "الإنارة العمومية بالطاقة المستدامة",
      "التضامن الاجتماعي ودعم الأسر المعوزة",
      "تشجيع التمدرس ومحاربة الهدر المدرسي"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
