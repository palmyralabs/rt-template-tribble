interface ContentItem {
    label: string;
    value: any;
}
interface DeleteConfirmDialogInput {
    isOpen?: boolean;
    onClose: () => void;
    label: string;
    contentData: ContentItem[];
    onDelete: () => void;
    id?: any;
    endPoint: any;
    aclCode?: string;
    aclCheck?: (code?: string) => boolean;
    className?: string;
}
declare function DeleteConfirmDialog(props: DeleteConfirmDialogInput): import("react").JSX.Element;
export { DeleteConfirmDialog };
export type { DeleteConfirmDialogInput, ContentItem };
