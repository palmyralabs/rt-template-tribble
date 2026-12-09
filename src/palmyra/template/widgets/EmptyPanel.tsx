import { ReactNode } from "react";
import { FiInbox } from "react-icons/fi";
import "./EmptyPanel.css";

interface IEmptyPanelProps {
    icon?: ReactNode;
    title?: string;
    message?: string;
    description?: string;
    action?: ReactNode;
    className?: string;
}

const EmptyPanel = (props: IEmptyPanelProps) => {
    const { icon, title, message, description, action, className } = props;
    const heading = title || message || 'No records found';

    return (
        <div className={`py-empty-panel ${className || ''}`}>
            <div className="py-empty-panel-icon">{icon || <FiInbox size={28} />}</div>
            {heading && <div className="py-empty-panel-title">{heading}</div>}
            {description && <div className="py-empty-panel-desc">{description}</div>}
            {action && <div className="py-empty-panel-action">{action}</div>}
        </div>
    );
};

export { EmptyPanel };
export type { IEmptyPanelProps };
