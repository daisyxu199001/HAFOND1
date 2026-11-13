import { notFound } from 'next/navigation';
import FosSeriesPage from '../../../../components/FosSeriesPage';

const supportedLocales = ['fr', 'es', 'de', 'ru', 'pt'];

const languageAlternates = {
  en: '/products/fos-series',
  fr: '/fr/products/fos-series',
  es: '/es/products/fos-series',
  de: '/de/products/fos-series',
  ru: '/ru/products/fos-series',
  pt: '/pt/products/fos-series',
  'x-default': '/products/fos-series'
};

export function generateStaticParams() {
  return supportedLocales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }) {
  const { locale } = await params;

  if (!supportedLocales.includes(locale)) {
    return {};
  }

  return {
    title: 'FOS Series Outdoor Fixed LED Display | HAFOND',
    description: 'FOS Series outdoor fixed LED display with multiple cabinet sizes and front-service options for project installations.',
    alternates: {
      canonical: `/${locale}/products/fos-series`,
      languages: languageAlternates
    }
  };
}

export default async function LocalizedFosSeriesPage({ params }) {
  const { locale } = await params;

  if (!supportedLocales.includes(locale)) {
    notFound();
  }

  return <FosSeriesPage language={locale} />;
}
