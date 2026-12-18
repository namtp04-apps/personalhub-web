import { ExpenseListPagePage } from '@/features/expense/pages/expense-list-page';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/expenses/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ExpenseListPagePage />;
}
