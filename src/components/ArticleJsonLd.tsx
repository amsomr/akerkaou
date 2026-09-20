interface ArticleJsonLdProps {
  title: string;
  description: string;
  url: string;
  image: string;
  datePublished?: string;
  dateModified?: string;
}

export default function ArticleJsonLd({
  title,
  description,
  url,
  image,
  datePublished = "2026-01-01",
  dateModified = "2026-03-01",
}: ArticleJsonLdProps) {
  const fullUrl = url.startsWith("http") ? url : `https://www.akerkaou.org${url}`;
  const fullImage = image.startsWith("http") ? image : `https://www.akerkaou.org${image}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    "headline": title,
    "description": description,
    "url": fullUrl,
    "image": [fullImage],
    "datePublished": datePublished,
    "dateModified": dateModified,
    "inLanguage": "ar",
    "author": {
      "@type": "Organization",
      "name": "جمعية أقرقاو للتنمية",
      "url": "https://www.akerkaou.org"
    },
    "publisher": {
      "@type": "Organization",
      "name": "جمعية أقرقاو للتنمية",
      "url": "https://www.akerkaou.org",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.akerkaou.org/hero-bg.jpg"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": fullUrl
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "الرئيسية",
        "item": "https://www.akerkaou.org"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "مشاريع وأنشطة الجمعية",
        "item": "https://www.akerkaou.org/#projects"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": title,
        "item": fullUrl
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
