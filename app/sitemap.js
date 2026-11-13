const baseUrl = 'https://ledhafond.com';
const locales = ['fr', 'es', 'de', 'ru', 'pt'];
const pagePaths = ['', '/inquiry', '/products/fos-series'];

function localizedUrl(locale, path) {
  return `${baseUrl}/${locale}${path}`;
}

export default function sitemap() {
  const entries = pagePaths.map((path) => ({
    url: `${baseUrl}${path || '/'}`,
    changeFrequency: path ? 'monthly' : 'weekly',
    priority: path ? 0.8 : 1
  }));

  for (const locale of locales) {
    for (const path of pagePaths) {
      entries.push({
        url: localizedUrl(locale, path),
        changeFrequency: path ? 'monthly' : 'weekly',
        priority: path ? 0.7 : 0.9
      });
    }
  }

  return entries;
}
