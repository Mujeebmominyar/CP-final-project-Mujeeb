import { PageHeader } from '@/components/ui/page-header';
import { BudgetsManager } from '@/components/forms/budgets-manager';
import { getCurrentUserProfile } from '@/lib/auth';

export default async function BudgetsPage() {
  const { profile } = await getCurrentUserProfile();
  return <div><PageHeader title='Budgets' description='Plan and track budget vs actual.'/><BudgetsManager role={profile!.role} /></div>;
}
