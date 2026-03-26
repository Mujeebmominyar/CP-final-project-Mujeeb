import { PageHeader } from '@/components/ui/page-header';
import { SettingsManager } from '@/components/forms/settings-manager';
import { requireRole } from '@/lib/auth';

export default async function SettingsPage() {
  await requireRole(['admin']);
  return <div><PageHeader title='Company Settings' description='Manage global company settings.'/><SettingsManager /></div>;
}
