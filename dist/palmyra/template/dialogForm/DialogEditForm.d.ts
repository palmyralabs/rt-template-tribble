import { FC } from 'react';
import { IFormEditInput } from '../Types';
interface IDialogEditInput extends IFormEditInput {
    open: boolean;
    onClose: () => void;
    size?: string | number;
    onRefresh?: () => void;
    refreshTopic?: any;
}
declare const DialogEditForm: FC<IDialogEditInput>;
export { DialogEditForm };
export type { IDialogEditInput };
