import { PageHeader } from '@/components/ui/page-header';
import { SalariesManager } from '@/components/forms/salaries-manager';
import { getCurrentUserProfile, requireRole } from '@/lib/auth';

export default async function SalariesPage() {
  await requireRole(['admin', 'accountant']);
  const { profile } = await getCurrentUserProfile();
  return <div><PageHeader title='Salaries' description='Monthly payroll management.'/><SalariesManager role={profile!.role} /></div>;
}
