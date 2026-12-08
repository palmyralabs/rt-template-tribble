import { FC, ReactNode } from 'react';
import { ErrorVariant } from '@palmyralabs/rt-forms';
import { ISummaryGridInput } from '../Types';
interface IPopupGridInput extends ISummaryGridInput {
    errorVariant?: ErrorVariant;
    EditFormlet: FC;
    NewFormlet: FC;
    gridRef?: any;
    size?: string | number;
    width?: any;
    height?: string;
    minWidth?: string;
    enableSaveVariants?: boolean;
    customDataSection?: {
        new?: any;
        edit?: any;
    };
    popup?: 'dialog' | 'drawer';
    onSaveSuccess?: (data: any) => void;
    onSaveFailure?: (e: any) => void;
    selectable?: 'single' | 'multi' | boolean;
    onSelectionChange?: (rows: any[]) => void;
    selectionBarContent?: (rows: any[], clear: () => void) => ReactNode;
}
declare function SummaryPopupGrid(props: IPopupGridInput): import('react').JSX.Element;
export { SummaryPopupGrid };
