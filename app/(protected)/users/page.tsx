import { PageHeader } from '@/components/ui/page-header';
import { UsersManager } from '@/components/forms/users-manager';
import { requireRole } from '@/lib/auth';

export default async function UsersPage() {
  await requireRole(['admin']);
  return <div><PageHeader title='Users' description='Create users and assign roles.'/><UsersManager /></div>;
}
