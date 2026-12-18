import { ExpenseCategoryListPage } from '@/features/expense/category/pages/category-list-page';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/_authenticated/expense-categories/')({
  component: RouteComponent,
});

function RouteComponent() {
  return <ExpenseCategoryListPage />;
}
