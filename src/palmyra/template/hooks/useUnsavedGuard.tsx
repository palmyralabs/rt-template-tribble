import { ReactNode, useState } from "react";
import { useUnsavedChangesGuard } from "@palmyralabs/rt-forms-mantine";
import { ConfirmDialog } from "../dialog/ConfirmDialog";

interface IUnsavedConfirmRenderProps {
    open: boolean;
    title?: string;
    message?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

interface IUnsavedGuardInput {
    enabled?: boolean;
    message?: string;
    title?: string;
    confirmText?: string;
    cancelText?: string;
    captureOnMount?: boolean;
    warnOnUnload?: boolean;
    renderConfirm?: (p: IUnsavedConfirmRenderProps) => ReactNode;
    onConfirmLeave?: () => void;
    onCancelLeave?: () => void;
}

const DEFAULT_MESSAGE = "You have unsaved changes. Leave without saving?";
const DEFAULT_TITLE = "Unsaved changes";

const useUnsavedGuard = (formRef: any, input: IUnsavedGuardInput = {}) => {
    const {
        enabled = false, message = DEFAULT_MESSAGE, title = DEFAULT_TITLE,
        confirmText, cancelText, captureOnMount, warnOnUnload, renderConfirm,
        onConfirmLeave, onCancelLeave
    } = input;

    const guard = useUnsavedChangesGuard(formRef, { enabled, captureOnMount, warnOnUnload, message });
    const [pending, setPending] = useState<null | (() => void)>(null);

    const requestClose = (action: () => void) => {
        if (!enabled || !guard.isDirty()) {
            action();
            return;
        }
        setPending(() => action);
    };

    const handleConfirm = () => {
        const action = pending;
        setPending(null);
        if (onConfirmLeave) onConfirmLeave();
        if (action) action();
    };

    const handleCancel = () => {
        setPending(null);
        if (onCancelLeave) onCancelLeave();
    };

    const open = pending !== null;

    const confirmElement: ReactNode = renderConfirm
        ? renderConfirm({ open, title, message, onConfirm: handleConfirm, onCancel: handleCancel })
        : <ConfirmDialog open={open} title={title} message={message}
            confirmText={confirmText} cancelText={cancelText}
            onConfirm={handleConfirm} onCancel={handleCancel} />;

    return {
        isDirty: guard.isDirty,
        captureBaseline: guard.captureBaseline,
        markSaved: guard.markSaved,
        requestClose,
        confirmElement
    };
};

export { useUnsavedGuard };
export type { IUnsavedGuardInput, IUnsavedConfirmRenderProps };
