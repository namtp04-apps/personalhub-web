import { useSearchExpenseCategories } from '@repo/api';
import { AppLink } from '@/shared/components/navigation';
import { ExpenseCategoryList } from '../components/category-list';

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
