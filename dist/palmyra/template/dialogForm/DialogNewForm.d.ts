import { FC } from 'react';
import { IFormNewInput } from '../Types';
interface IDialogNewInput extends IFormNewInput {
    open: boolean;
    onClose: () => void;
    size?: string | number;
    onRefresh?: () => void;
    refreshTopic?: any;
}
declare const DialogNewForm: FC<IDialogNewInput>;
export { DialogNewForm };
export type { IDialogNewInput };
