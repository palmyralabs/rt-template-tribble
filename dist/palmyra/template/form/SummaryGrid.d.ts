import { ReactNode } from 'react';
import { ISummaryGridInput } from '../Types';
interface IGridInput extends ISummaryGridInput {
    gridRef?: any;
    clickTo?: 'view' | 'edit';
    onRowClick?: (rowData: any) => void;
    navigatePath?: string | ((rowData: any) => string);
    getRowClass?: (rowData: any) => string | undefined;
    selectable?: 'single' | 'multi' | boolean;
    onSelectionChange?: (rows: any[]) => void;
    selectionBarContent?: (rows: any[], clear: () => void) => ReactNode;
}
declare function SummaryGrid(props: IGridInput): import("react").JSX.Element;
export { SummaryGrid };
