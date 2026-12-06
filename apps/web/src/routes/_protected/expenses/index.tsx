import { ExpenseListPagePage } from '@/features/expense';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_protected/expenses/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ExpenseListPagePage />;
}
