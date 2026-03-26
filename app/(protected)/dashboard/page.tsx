import { createServerClient } from '@/lib/supabase/server';
import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page-header';
import { currency } from '@/lib/utils';

export default async function DashboardPage() {
  const supabase = await createServerClient();
  const date = new Date();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();

  const [{ data: expenses }, { data: budgets }, { data: loans }, { data: salaries }, { data: activities }] = await Promise.all([
    supabase.from('expenses').select('amount').gte('date', `${year}-${String(month).padStart(2, '0')}-01`),
    supabase.from('budgets').select('planned_amount,actual_amount').eq('month', month).eq('year', year),
    supabase.from('loans').select('remaining_balance,status'),
    supabase.from('salary_payments').select('net_salary,status').eq('pay_month', month).eq('pay_year', year),
    supabase.from('activity_logs').select('*').order('created_at', { ascending: false }).limit(8)
  ]);

  const totalExpenses = expenses?.reduce((a, b) => a + b.amount, 0) ?? 0;
  const totalBudget = budgets?.reduce((a, b) => a + b.planned_amount, 0) ?? 0;
  const totalActual = budgets?.reduce((a, b) => a + b.actual_amount, 0) ?? 0;
  const outstandingLoans = loans?.reduce((a, b) => a + b.remaining_balance, 0) ?? 0;
  const monthlySalaries = salaries?.reduce((a, b) => a + b.net_salary, 0) ?? 0;
  const unpaidSalaries = salaries?.filter((s) => s.status === 'unpaid').length ?? 0;
  const overdueLoans = loans?.filter((l) => l.status === 'overdue').length ?? 0;
  const overBudget = budgets?.filter((b) => b.actual_amount > b.planned_amount).length ?? 0;

  return (
    <div>
      <PageHeader title="Dashboard" description="Monthly financial and operations overview" />
      <div className="grid gap-4 md:grid-cols-5">
        <Card><p className="text-sm text-slate-500">Monthly Expenses</p><p className="text-xl font-bold">{currency(totalExpenses)}</p></Card>
        <Card><p className="text-sm text-slate-500">Total Budget</p><p className="text-xl font-bold">{currency(totalBudget)}</p></Card>
        <Card><p className="text-sm text-slate-500">Budget vs Actual</p><p className="text-xl font-bold">{currency(totalBudget - totalActual)}</p></Card>
        <Card><p className="text-sm text-slate-500">Outstanding Loans</p><p className="text-xl font-bold">{currency(outstandingLoans)}</p></Card>
        <Card><p className="text-sm text-slate-500">Monthly Salaries</p><p className="text-xl font-bold">{currency(monthlySalaries)}</p></Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card>
          <h3 className="mb-2 font-semibold">Alerts</h3>
          <ul className="space-y-1 text-sm">
            <li>Overdue loans: {overdueLoans}</li>
            <li>Unpaid salaries: {unpaidSalaries}</li>
            <li>Over-budget categories: {overBudget}</li>
          </ul>
        </Card>
        <Card>
          <h3 className="mb-2 font-semibold">Recent Activity</h3>
          <div className="space-y-2 text-sm">
            {activities?.length ? activities.map((a) => <p key={a.id}><span className="font-medium">{a.action}</span> on {a.entity_type}</p>) : <p>No recent activity.</p>}
          </div>
        </Card>
      </div>
    </div>
  );
}
