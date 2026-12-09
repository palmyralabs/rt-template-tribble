import { ReactNode } from 'react';
interface IEmptyPanelProps {
    icon?: ReactNode;
    title?: string;
    message?: string;
    description?: string;
    action?: ReactNode;
    className?: string;
}
declare const EmptyPanel: (props: IEmptyPanelProps) => import('react').JSX.Element;
export { EmptyPanel };
export type { IEmptyPanelProps };
