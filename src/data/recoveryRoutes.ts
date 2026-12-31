import { SERVICE_CATEGORIES } from './servicesData';

// Historical URLs with a directly matching service in the current source.
// Other retired URLs remain pending until their original content is recovered.
const historical: [string, string][] = [
  ['/services/website-development', 'website-development'],
  ['/services/software-development', 'custom-software-development'],
  ['/services/mobile-app-development', 'mobile-app-development'],
  ['/services/software-development/erp', 'erp-crm-development'],
  ['/services/software-development/hospital-management-system', 'hospital-clinic-ms'],
  ['/services/software-development/business-automation', 'business-process-automation'],
  ['/services/website-development/website-maintenance', 'website-maintenance'],
  ['/services/ai-solutions/ai-automation', 'ai-automation'],
  ['/services/ai-solutions/ai-chatbots', 'ai-chatbots-assistants'],
  ['/services/digital-marketing/seo', 'seo'],
  ['/services/cloud-solutions/backup-solutions', 'backup-disaster-recovery'],
];
export const RECOVERY_ROUTES = historical.map(([path, id]) => {
  const category = SERVICE_CATEGORIES.find(c => c.subcategories.some(s => s.id === id));
  const service = category?.subcategories.find(s => s.id === id);
  if (!category || !service) throw new Error('Missing service mapping: ' + path);
  return { path, service, category };
});
