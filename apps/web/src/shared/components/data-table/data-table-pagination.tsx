import { Pagination } from '@repo/ui';
import type { Table } from '@tanstack/react-table';

interface DataTablePaginationProps<TData> {
  table: Table<TData>;
  size?: 'sm' | 'md' | 'lg';
}

export const DataTablePagination = <TData,>({ table, size = 'sm' }: DataTablePaginationProps<TData>) => {
  const { pageIndex, pageSize } = table.getState().pagination;

  const pageCount = table.getPageCount();
  const rowCount = table.getRowCount();

  const start = rowCount === 0 ? 0 : pageIndex * pageSize + 1;
  const end = Math.min((pageIndex + 1) * pageSize, rowCount);

  const pages = Array.from({ length: pageCount }, (_, index) => index + 1);

  return (
    <Pagination size={size}>
      <Pagination.Summary>
        {start} to {end} of {rowCount} results
      </Pagination.Summary>

      <Pagination.Content>
        <Pagination.Item>
          <Pagination.Previous isDisabled={!table.getCanPreviousPage()} onPress={() => table.previousPage()}>
            <Pagination.PreviousIcon />
            Prev
          </Pagination.Previous>
        </Pagination.Item>

        {pages.map((page) => (
          <Pagination.Item key={page}>
            <Pagination.Link isActive={page === pageIndex + 1} onPress={() => table.setPageIndex(page - 1)}>
              {page}
            </Pagination.Link>
          </Pagination.Item>
        ))}

        <Pagination.Item>
          <Pagination.Next isDisabled={!table.getCanNextPage()} onPress={() => table.nextPage()}>
            Next
            <Pagination.NextIcon />
          </Pagination.Next>
        </Pagination.Item>
      </Pagination.Content>
    </Pagination>
  );
};
