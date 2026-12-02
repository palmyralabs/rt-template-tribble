import { ReactNode } from 'react';
interface Breadcrumb {
    label: string;
    onClick?: () => void;
}
interface WorkflowAction {
    id: any;
    name: string;
    onClick: () => void;
}
interface StatusInfo {
    text?: string;
    color?: string;
    bgColor?: string;
    dotColor?: string;
    icon?: ReactNode;
    label?: string;
    suffix?: string;
}
interface PageHeaderProps {
    breadcrumbs?: Breadcrumb[];
    title: string;
    subTitle?: string;
    badge?: ReactNode;
    status?: ReactNode;
    topActions?: ReactNode;
    statusInfo?: StatusInfo;
    statusExtra?: ReactNode;
    workflowActions?: WorkflowAction[];
    workflowColorMap?: Record<string, string>;
    workflowIconMap?: Record<string, ReactNode>;
    testId?: string;
}
declare const PageHeader: ({ breadcrumbs, title, subTitle, badge, status, topActions, statusInfo, statusExtra, workflowActions, workflowColorMap, workflowIconMap, testId }: PageHeaderProps) => import("react").JSX.Element;
export type { PageHeaderProps, Breadcrumb, WorkflowAction, StatusInfo };
export { PageHeader };
