import { notFound } from 'next/navigation';
import HomePage from '../../components/HomePage';

const supportedLocales = ['fr', 'es', 'de', 'ru', 'pt'];

const localeMetadata = {
  fr: {
    title: 'Fabricant d’écrans LED sur mesure | HAFOND',
    description: 'Solutions d’écrans LED sur mesure pour formes créatives, vitrages transparents, sols interactifs et installations non standard.'
  },
  es: {
    title: 'Fabricante de pantallas LED a medida | HAFOND',
    description: 'Pantallas LED personalizadas para formas creativas, vidrio transparente, pisos interactivos e instalaciones no estándar.'
  },
  de: {
    title: 'Hersteller kundenspezifischer LED-Displays | HAFOND',
    description: 'Kundenspezifische LED-Displays für kreative Formen, transparentes Glas, interaktive Böden und Sonderinstallationen.'
  },
  ru: {
    title: 'Производитель нестандартных LED-экранов | HAFOND',
    description: 'Индивидуальные LED-экраны для креативных форм, прозрачного стекла, интерактивных полов и нестандартных проектов.'
  },
  pt: {
    title: 'Fabricante de telas LED personalizadas | HAFOND',
    description: 'Telas LED personalizadas para formatos criativos, vidro transparente, pisos interativos e instalações não padronizadas.'
  }
};

const languageAlternates = {
  en: '/',
  fr: '/fr',
  es: '/es',
  de: '/de',
  ru: '/ru',
  pt: '/pt',
  'x-default': '/'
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
    ...localeMetadata[locale],
    alternates: {
      canonical: `/${locale}`,
      languages: languageAlternates
    }
  };
}

export default async function LocalizedHomePage({ params }) {
  const { locale } = await params;

  if (!supportedLocales.includes(locale)) {
    notFound();
  }

  return <HomePage language={locale} />;
}
