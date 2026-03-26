import { PageHeader } from '@/components/ui/page-header';
import { EmployeesManager } from '@/components/forms/employees-manager';
import { getCurrentUserProfile } from '@/lib/auth';

export default async function EmployeesPage() {
  const { profile } = await getCurrentUserProfile();
  return <div><PageHeader title='Employees' description='Manage employee records.'/><EmployeesManager role={profile!.role} /></div>;
}
