import { notFound } from 'next/navigation';
import InquiryPage from '../../../components/InquiryPage';

const supportedLocales = ['fr', 'es', 'de', 'ru', 'pt'];

const languageAlternates = {
  en: '/inquiry',
  fr: '/fr/inquiry',
  es: '/es/inquiry',
  de: '/de/inquiry',
  ru: '/ru/inquiry',
  pt: '/pt/inquiry',
  'x-default': '/inquiry'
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
    title: 'HAFOND LED Display Project Inquiry',
    description: 'Send HAFOND the application, size, environment and project requirements for your custom LED display.',
    alternates: {
      canonical: `/${locale}/inquiry`,
      languages: languageAlternates
    }
  };
}

export default async function LocalizedInquiryPage({ params }) {
  const { locale } = await params;

  if (!supportedLocales.includes(locale)) {
    notFound();
  }

  return <InquiryPage language={locale} />;
}
