import { Table, type SortDescriptor } from '@repo/ui';
import { flexRender, type SortingState, type Table as TanstackTable } from '@tanstack/react-table';
import { DataTablePagination } from './data-table-pagination';
import { useMemo } from 'react';

interface DataTableProps<TData> {
  table: TanstackTable<TData>;
  ariaLabel?: string;
  minWidth?: string;
}
function toSortDescriptor(sorting: SortingState): SortDescriptor | undefined {
  const first = sorting[0];
  if (!first) return undefined;
  return {
    column: first.id,
    direction: first.desc ? 'descending' : 'ascending',
  };
}
function toSortingState(descriptor: SortDescriptor): SortingState {
  return [{ desc: descriptor.direction === 'descending', id: descriptor.column as string }];
}

export const DataTable = <TData,>({ table, ariaLabel = 'Data Table', minWidth }: DataTableProps<TData>) => {
  const sorting = table.getState().sorting;

  const sortDescriptor = useMemo(() => toSortDescriptor(sorting), [sorting]);

  return (
    <Table>
      <Table.ScrollContainer>
        <Table.Content
          aria-label={ariaLabel}
          className={minWidth}
          sortDescriptor={sortDescriptor}
          onSortChange={(d) => table.setSorting(toSortingState(d))}
        >
          <Table.Header>
            {table.getHeaderGroups()[0]?.headers.map((header) => (
              <Table.Column
                key={header.id}
                allowsSorting={header.column.getCanSort()}
                id={header.id}
                isRowHeader={header.id === 'name'}
              >
                {({ sortDirection }) => (
                  <Table.SortableColumnHeader sortDirection={sortDirection}>
                    {flexRender(header.column.columnDef.header, header.getContext())}
                  </Table.SortableColumnHeader>
                )}
              </Table.Column>
            ))}
          </Table.Header>
          <Table.Body>
            {table.getRowModel().rows.map((row) => (
              <Table.Row key={row.id} id={row.id}>
                {row.getAllCells().map((cell) => (
                  <Table.Cell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</Table.Cell>
                ))}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
      <Table.Footer>
        <DataTablePagination table={table} />
      </Table.Footer>
    </Table>
  );
};
