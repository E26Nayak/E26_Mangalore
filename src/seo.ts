import { SERVICE_CATEGORIES } from './data/servicesData';
import { RECOVERY_ROUTES } from './data/recoveryRoutes';
import { TRAINING_SCHOOLS } from './data/careersData';

export const ORIGIN = 'https://www.e26media.com';
type Page = { path: string; title: string; description: string };
const page = (path: string, title: string, description: string): Page => ({path, title: title + ' | E26 Media', description});
export const PAGES: Page[] = [
  page('/', 'Web, Software, Mobile Apps & AI Engineering', 'E26 Media builds custom websites, business software, mobile apps, AI automation and digital marketing systems across Mangaluru, Bengaluru and Dubai.'),
  page('/services', 'Digital & Engineering Services', 'Explore E26 Media’s web development, business software, mobile applications, AI automation, digital marketing, cybersecurity and IT infrastructure services.'),
  ...SERVICE_CATEGORIES.map(c => page('/services/' + c.slug, c.title, c.headline)),
  ...RECOVERY_ROUTES.map(r => page(r.path, r.service.title, r.service.description)),
  page('/about', 'About Our Engineering Studio', 'Meet E26 Media and learn about our approach to designing, engineering and scaling digital experiences.'),
  page('/our-work', 'Projects & Portfolio', 'Explore E26 Media’s digital projects, software systems, websites and creative work.'),
  page('/contact', 'Contact Our Team', 'Contact E26 Media’s team about web development, software, AI automation, marketing or your next digital project.'),
  page('/blogs', 'Engineering & Growth Insights', 'Explore E26 Media articles on web engineering, software, AI, user experience, SEO and digital growth.'),
  page('/careers', 'Careers, Training & Internships', 'Explore career opportunities, professional training and internships at E26 Media.'),
  page('/careers/internship', 'Internships', 'Explore internship opportunities, practical projects and professional learning at E26 Media.'),
  page('/careers/hiring', 'Open Roles & Hiring', 'Explore available career paths and hiring opportunities at E26 Media.'),
  page('/careers/training', 'Professional Training Programmes', 'Explore E26 Media training programmes in technology, design and digital marketing.'),
  ...TRAINING_SCHOOLS.map(s => page('/careers/training/' + s.id, s.name, s.heroSub)),
  page('/success-story', 'Student Success Stories', 'Explore E26 Media training and student success stories.'),
];
export const normalizePath = (path: string) => path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
export const getPage = (path: string) => PAGES.find(p => p.path === normalizePath(path));
export function schemaFor(path: string) {
  const entry = getPage(path);
  if (!entry) return undefined;
  const org = ORIGIN + '/#organization', website = ORIGIN + '/#website', url = ORIGIN + entry.path;
  const graph: object[] = [
    { '@type': 'Organization', '@id': org, name: 'E26 Media', url: ORIGIN + '/' },
    { '@type': 'WebSite', '@id': website, name: 'E26 Media', url: ORIGIN + '/', publisher: { '@id': org } },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: entry.title, description: entry.description, isPartOf: { '@id': website } },
  ];
  const category = SERVICE_CATEGORIES.find(c => entry.path === '/services/' + c.slug);
  if (category) graph.push({ '@type': 'Service', name: category.title, description: category.headline, url, provider: { '@id': org } });
  const recovered = RECOVERY_ROUTES.find(r => r.path === entry.path);
  if (recovered) graph.push({ '@type': 'Service', name: recovered.service.title, description: recovered.service.description, url, provider: { '@id': org } });
  return { '@context': 'https://schema.org', '@graph': graph };
}
export function applySeo(path: string) {
  const entry = getPage(path);
  document.title = entry?.title ?? 'Page not found | E26 Media';
  const setMeta = (name: string, value: string) => {
    let elem = document.head.querySelector<HTMLMetaElement>('meta[name="' + name + '"]');
    if (!elem) { elem = document.createElement('meta'); elem.name = name; document.head.append(elem); }
    elem.content = value;
  };
  setMeta('description', entry?.description ?? 'This page could not be found.');
  setMeta('robots', entry ? 'index, follow' : 'noindex, follow');
  const canonical = document.head.querySelector<HTMLLinkElement>('link[rel=canonical]');
  if (entry) {
    const link = canonical || document.createElement('link');
    link.rel = 'canonical'; link.href = ORIGIN + entry.path;
    if (!canonical) document.head.append(link);
  } else canonical?.remove();
  document.getElementById('page-schema')?.remove();
  if (entry) {
    const script = document.createElement('script'); script.type = 'application/ld+json'; script.id = 'page-schema';
    script.textContent = JSON.stringify(schemaFor(entry.path)); document.head.append(script);
  }
}
