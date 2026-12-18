import type { ExpenseCategoriesResponse } from '@repo/api';
import { ExpenseCategoryListItem } from './category-list-item';

interface Props {
  data?: ExpenseCategoriesResponse;
}

export const ExpenseCategoryList = (props: Props) => {
  const { data } = props;

  return (
    <div className="grid gap-3">
      {data?.content?.map((expense) => (
        <ExpenseCategoryListItem key={expense.id} {...expense} />
      ))}
    </div>
  );
};
