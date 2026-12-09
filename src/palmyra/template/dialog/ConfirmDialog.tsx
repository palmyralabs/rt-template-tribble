import { Button, Modal } from "@mantine/core";
import { ReactNode } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import "./ConfirmDialog.css";

interface IConfirmDialogProps {
    open: boolean;
    title?: string;
    message?: ReactNode;
    icon?: ReactNode;
    confirmText?: string;
    cancelText?: string;
    color?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

const ConfirmDialog = (props: IConfirmDialogProps) => {
    const {
        open, title = "Confirm", message, icon, confirmText = "Leave",
        cancelText = "Stay", color = "red", onConfirm, onCancel
    } = props;

    return (
        <Modal opened={open} onClose={onCancel} title={title} centered zIndex={1100} size="sm">
            <div className="py-confirm-dialog-body">
                <div className="py-confirm-dialog-icon">{icon || <FiAlertTriangle size={20} />}</div>
                <div className="py-confirm-dialog-message">{message}</div>
            </div>
            <div className="py-confirm-dialog-actions">
                <Button variant="default" onClick={onCancel}>{cancelText}</Button>
                <Button color={color} onClick={onConfirm}>{confirmText}</Button>
            </div>
        </Modal>
    );
};

export { ConfirmDialog };
export type { IConfirmDialogProps };
