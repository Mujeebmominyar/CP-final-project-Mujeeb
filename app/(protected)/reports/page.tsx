import { PageHeader } from '@/components/ui/page-header';
import { ReportsView } from '@/components/forms/reports-view';

export default function ReportsPage() {
  return <div><PageHeader title='Reports' description='Generate and export CSV reports.'/><ReportsView /></div>;
}
