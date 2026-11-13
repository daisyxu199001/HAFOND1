import InquiryPage from '../../components/InquiryPage';

export const metadata = {
  title: 'Send an Inquiry | HAFOND LED Display',
  description:
    'Send your LED display project inquiry to HAFOND with name, email, phone, company, country, product requirements and message fields.',
  alternates: {
    canonical: '/inquiry',
    languages: {
      en: '/inquiry',
      fr: '/fr/inquiry',
      es: '/es/inquiry',
      de: '/de/inquiry',
      ru: '/ru/inquiry',
      pt: '/pt/inquiry',
      'x-default': '/inquiry'
    }
  }
};

export default function Page() {
  return <InquiryPage language="en" />;
}
