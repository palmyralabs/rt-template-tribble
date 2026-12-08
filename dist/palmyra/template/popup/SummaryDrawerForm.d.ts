import { ErrorVariant } from '@palmyralabs/rt-forms';
import { FC } from 'react';
import { IOptions } from '../Types';
interface IDialogGridFormInput {
    options: IOptions;
    EditFormlet: FC;
    NewFormlet: FC;
    gridRef: any;
    title?: any;
    idKey?: string;
    size?: string | number;
    width?: string | number;
    height?: string;
    minWidth?: string;
    dialogHeight?: string;
    dialogWidth?: string;
    dialogMinWidth?: string;
    enableSaveVariants?: boolean;
    onSaveSuccess?: (data: any) => void;
    onSaveFailure?: (e: any) => void;
    customDataSection?: {
        new?: any;
        edit?: any;
    };
    errorVariant?: ErrorVariant;
}
interface IDrawerForm {
    setData: (d: any) => void;
}
declare const SummaryDrawerForm: import('react').ForwardRefExoticComponent<IDialogGridFormInput & import('react').RefAttributes<IDrawerForm>>;
export { SummaryDrawerForm };
