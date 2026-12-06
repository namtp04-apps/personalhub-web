import { ExpenseCategoryListPage } from '@/features/expense/category';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_protected/expense-categories/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ExpenseCategoryListPage />;
}
