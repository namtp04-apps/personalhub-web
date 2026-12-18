import type { SearchExpenseCategoryItem } from '@repo/api';
import { Label, Surface } from '@repo/ui';

interface Props extends SearchExpenseCategoryItem {}

export const ExpenseCategoryListItem = (props: Props) => {
  const { color, createdAt, description, icon, id, name, parentName, updatedAt } = props;

  return (
    <Surface>
      <Label>{name}</Label>
      <span>{parentName}</span>
    </Surface>
  );
};
