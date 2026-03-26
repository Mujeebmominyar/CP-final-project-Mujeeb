import { PageHeader } from '@/components/ui/page-header';
import { LoansManager } from '@/components/forms/loans-manager';
import { getCurrentUserProfile } from '@/lib/auth';

export default async function LoansPage() {
  const { profile } = await getCurrentUserProfile();
  return <div><PageHeader title='Loans' description='Manage loans and payments.'/><LoansManager role={profile!.role} /></div>;
}
