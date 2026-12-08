import { ErrorVariant } from '@palmyralabs/rt-forms';
import { FC } from 'react';
import { IOptions } from '../Types';
interface IDialogGridFormInput {
    options: IOptions;
    EditFormlet: FC;
    NewFormlet: FC;
    customDataSection?: {
        new?: any;
        edit?: any;
    };
    gridRef: any;
    onSaveSuccess?: (data: any) => void;
    onSaveFailure?: (e: any) => void;
    title?: string | {
        grid?: string;
        new?: string;
        edit?: string;
    };
    idKey?: string;
    size?: string | number;
    width?: string | number;
    height?: string;
    minWidth?: string;
    dialogHeight?: string;
    dialogWidth?: string;
    dialogMinWidth?: string;
    enableSaveVariants?: boolean;
    errorVariant?: ErrorVariant;
}
interface IDialogForm {
    setData: (d: any) => void;
}
declare const SummaryDialogForm: import('react').ForwardRefExoticComponent<IDialogGridFormInput & import('react').RefAttributes<IDialogForm>>;
export { SummaryDialogForm };
export type { IDialogForm, IDialogGridFormInput };
