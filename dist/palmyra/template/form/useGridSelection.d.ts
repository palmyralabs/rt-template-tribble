interface IGridSelectionInput {
    selectable?: 'single' | 'multi' | boolean;
    idKey: string;
    dataRef: {
        current: any[];
    };
    onSelectionChange?: (rows: any[]) => void;
}
declare const useGridSelection: (opts: IGridSelectionInput) => {
    enabled: boolean;
    getTableOptions: () => {
        state: {
            rowSelection: Record<string, boolean>;
        };
        enableRowSelection: boolean;
        enableMultiRowSelection: boolean;
        onRowSelectionChange: (updater: any) => void;
        getRowId: (row: any) => string;
        getFilteredRowModel: (table: import('@tanstack/table-core').Table<unknown>) => () => import('@tanstack/table-core').RowModel<unknown>;
        debug: boolean;
    };
    preProcessColumns: (columnDefs: any[]) => void;
    selectedRows: any[];
    clear: () => void;
};
export { useGridSelection };
export type { IGridSelectionInput };
