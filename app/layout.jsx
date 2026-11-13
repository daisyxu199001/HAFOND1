import './globals.css';
import WhatsAppFloat from '../components/WhatsAppFloat';

export const metadata = {
  metadataBase: new URL('https://ledhafond.com'),
  title: 'Custom & Creative LED Display Manufacturer | HAFOND',
  description:
    'Plan custom LED displays for creative shapes, transparent glass, interactive floors and non-standard installations with HAFOND engineering support.',
  icons: {
    icon: '/favicon.svg'
  },
  openGraph: {
    title: 'Custom & Creative LED Display Manufacturer | HAFOND',
    description:
      'Custom LED displays for creative shapes, transparent glass, interactive floors and non-standard project installations.',
    images: ['/assets/generated/hero-outdoor-facade.png']
  },
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      fr: '/fr',
      es: '/es',
      de: '/de',
      ru: '/ru',
      pt: '/pt',
      'x-default': '/'
    }
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
