import { PageHeader } from '@/components/ui/page-header';
import { ExpensesManager } from '@/components/forms/expenses-manager';
import { getCurrentUserProfile } from '@/lib/auth';

export default async function ExpensesPage() {
  const { profile } = await getCurrentUserProfile();
  return <div><PageHeader title='Expenses' description='Track operating expenses and receipts.'/><ExpensesManager role={profile!.role} /></div>;
}
