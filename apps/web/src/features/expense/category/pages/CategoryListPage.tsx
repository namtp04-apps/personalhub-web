import { useSearchExpenseCategories } from '@repo/api';
import { ExpenseCategoryList } from '../components';
import { AppLink } from '@/components/navigation';

export const ExpenseCategoryListPage = () => {
  const categories = useSearchExpenseCategories(undefined, {
    query: {
      placeholderData: (prev) => prev,
    },
  });

  return (
    <div>
      <AppLink href="/">Back</AppLink>
      <ExpenseCategoryList data={categories.data?.data} />
    </div>
  );
};
