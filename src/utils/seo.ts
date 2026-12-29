import { SITE } from '../data/site';
import { PRODUCTS, type GeosyntheticProduct } from '../data/products';

function abs(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${SITE.domain}${path.startsWith('/') ? path : `/${path}`}`;
}

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'HomeAndConstructionBusiness'],
    '@id': `${SITE.domain}/#business`,
    name: SITE.name,
    url: `${SITE.domain}/`,
    description: SITE.description,
    telephone: SITE.phoneInternational,
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Malang',
      addressRegion: 'Jawa Timur',
      addressCountry: 'ID',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Katalog Material Geosintetik & Jasa Pemasangan Geoprima Nusantara',
      itemListElement: PRODUCTS.map((p) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: p.name,
          description: p.summary,
          image: abs(p.image),
          url: abs(`/produk/${p.slug}/`),
        },
      })),
    },
  };
}

export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.domain}/#website`,
    url: `${SITE.domain}/`,
    name: SITE.name,
    description: SITE.description,
    publisher: { '@id': `${SITE.domain}/#business` },
    inLanguage: 'id-ID',
  };
}

export function getProductSchema(product: GeosyntheticProduct) {
  const url = abs(`/produk/${product.slug}/`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.description,
    image: abs(product.image),
    category: product.category,
    material: product.material,
    brand: { '@type': 'Brand', name: SITE.name },
    url,
  };
}

export function getInstallationServiceSchema() {
  const url = abs('/jasa-pemasangan/');
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: 'Jasa Pemasangan & Welding Geomembrane HDPE serta Geotextile',
    serviceType: 'Instalasi & Welding Geosintetik',
    provider: { '@id': `${SITE.domain}/#business` },
    areaServed: { '@type': 'Country', name: 'Indonesia' },
    url,
    description:
      'Layanan pemasangan dan penyambungan (hot wedge & extrusion welding) geomembrane HDPE, geotextile, geobag, geogrid, dan geocell untuk tambak, embung, IPAL, TPA, serta perkuatan jalan di seluruh Indonesia.',
  };
}

export function getBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function getFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export function getArticleSchema(article: {
  slug: string;
  title: string;
  description: string;
  publishDate: string;
  author: string;
  heroImage: string;
  category: string;
}) {
  const url = abs(`/artikel/${article.slug}/`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: article.title,
    description: article.description,
    image: abs(article.heroImage),
    datePublished: article.publishDate,
    dateModified: article.publishDate,
    articleSection: article.category,
    inLanguage: 'id-ID',
    author: {
      '@type': 'Organization',
      name: article.author,
      url: `${SITE.domain}/`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': `${SITE.domain}/#business`,
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: abs('/icon-512.png'),
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };
}
