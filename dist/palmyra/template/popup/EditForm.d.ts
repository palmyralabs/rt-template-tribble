import { FC, RefObject } from 'react';
import { IOptions } from '../Types';
import { ErrorVariant, ISaveForm } from '@palmyralabs/rt-forms';
import { ErrorHandler } from '@palmyralabs/palmyra-wire';
interface IFormInput {
    options: IOptions;
    id: string;
    FORMLET: FC;
    onQueryFailure: ErrorHandler;
    handleKeyPress: (event: any) => void;
    setValid: (s: any) => void;
    formRef: RefObject<ISaveForm>;
    customDataSection?: any;
    errorVariant?: ErrorVariant;
}
declare function EditForm(props: IFormInput): import('react').JSX.Element;
export { EditForm };
