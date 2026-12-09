import { IEndPoint, IEndPointOptions, MultiEndPoint } from "@palmyralabs/palmyra-wire"
import { DataGridPluginOptions, ErrorVariant, IExportOptions, PalmyraGridOptions } from "@palmyralabs/rt-forms"
import { GridXExtraProps, IDataGridDefaultControlConfig } from "@palmyralabs/rt-forms-mantine"
import { FC, JSX, ReactNode } from "react"

type ITitle = string | {
    grid?: string;
    new?: string;
    edit?: string;
    view?: string;
};

interface IPageInput {
    title?: ITitle,
    pageName: string,
    errorText?: any
}

interface IOptions {
    endPoint: IEndPoint,
    endPointOptions?: IEndPointOptions
    idKey?: string
}

interface queryOptions {
    queryOptions?: {
        filter?: any
    },
}

interface IFormInput {
    onComplete?: (data: any) => void,
    onSave?: (data: any) => void,
    onFailure?: (error: any) => void,
    onCancel?: () => void
}

interface IFormEditInput extends IPageInput {
    errorVariant?: ErrorVariant,
    options?: IOptions,
    id: string,
    children?: any,
    endPoint: string | MultiEndPoint
    // customizer?: IFormCustomizer,
    onSaveSuccess?: (data: any) => void;
    onSaveFailure?: (e: any) => void;
    preSave?: (data: any) => any;
    onDataRefresh?: (data: any) => void
    onQueryData?: (data: any) => any
    aclCode?: string
    aclCheck?: (code?: string) => boolean
    formRef?: any
    customRequestData?: Record<string, any>
    successMsg?: string
    saveOverride?: (formData: any) => Promise<any>
    saveDisabled?: boolean
    customBtn?: ReactNode
    headerContent?: ReactNode
}

interface IFormNewInput extends IPageInput, IFormInput {
    errorVariant?: ErrorVariant,
    options?: IOptions,
    children?: any,
    id?: string,
    initialData?: {},
    successMsg?: string,
    endPoint: string
    formListener?: any
    aclCode?: string,
    aclCheck?: (code?: string) => boolean
    onSaveSuccess?: (data: any) => void;
    onSaveFailure?: (e: any) => void;
    onQueryData?: (e: any) => void;
    preSave?: (data: any) => any;
    formRef?: any
    customRequestData?: Record<string, any>
    saveOverride?: (formData: any) => Promise<any>
    saveDisabled?: boolean
    customBtn?: ReactNode
    headerContent?: ReactNode
}

interface IFormViewInput extends IPageInput, IFormInput {
    errorVariant?: ErrorVariant,
    options: IOptions,
    id: string,
    children: any
    customBtn?: ReactNode
    headerContent?: ReactNode
    leftContent?: ReactNode
    onQueryData?: (data: any) => any
    formRef?: any
    aclCode?: string
    aclCheck?: (code?: string) => boolean
    showEditButton?: boolean
    showBackButton?: boolean
    isEnableEdit?: boolean
}

interface IGridInput extends Pick<GridXExtraProps,
    'paginationPosition' | 'paginationOptions' | 'onFilterEvent' | 'filterStrategy' |
    'filterControllerRef' | 'stickyHeader' | 'maxHeight' | 'groupBy' | 'groupCollapsible' |
    'defaultCollapsedGroups' | 'aggregations' | 'summaryLabel' | 'columnPinning' | 'rowPinning' |
    'loadingOverlay' | 'loader' | 'loadingText' | 'transformResult' | 'transformRequest'> {
    customizer?: PalmyraGridOptions<any>['customizer'],
    quickSearch?: string,
    lsKey?: string,
    options: IOptions & queryOptions,
    columns: PalmyraGridOptions<any>['columns'],
    pageSize?: PalmyraGridOptions<any>['pageSize'],
    pagination?: PalmyraGridOptions<any>['pagination']
    exportOptions?: IExportOptions,
    defaultParams?: PalmyraGridOptions<any>['defaultParams'],
    Child?: FC,
    childProps?: Record<any, any>,
    getPluginOptions?: PalmyraGridOptions<any>['getPluginOptions'];
    DataGridControls?: (props: DataGridPluginOptions) => JSX.Element;
    DataGridPagination?: (props: DataGridPluginOptions) => JSX.Element;
    EmptyChild?: FC;
    onDataChange?: (newData: any[], oldData?: any[]) => void;
    onFetchFailure?: (error: any) => void;
    filter?: any
}

interface ISummaryGridInput extends IPageInput, IGridInput {
    densityOptions?: any,
    idKey?: string,
    disableRowClick?: boolean
    showFooter?: boolean
}

interface SummaryGridPluginOptions extends DataGridPluginOptions {
    newRecord: () => void
    exportOptions?: IExportOptions
}

interface PopupGridPluginOptions extends DataGridPluginOptions {
    setFormData: (d: any) => void
    exportOptions?: IExportOptions
}

interface ITemplateGridControlConfig extends IDataGridDefaultControlConfig {
    addText?: string
    addVisible?: boolean
    onNewClick?: () => void
    aclCode?: string
    aclCheck?: (code?: string) => boolean
    filterField?: ReactNode
    customBtn?: ReactNode
    exportFormats?: Record<string, string>
    filters?: Record<string, any>
    setFilters?: (f: Record<string, any>) => void
    onClearFilters?: () => void
}

export type {
    IPageInput, IFormEditInput, IFormNewInput, IFormViewInput, ITitle,
    ISummaryGridInput, IFormInput, IOptions, SummaryGridPluginOptions, PopupGridPluginOptions,
    ITemplateGridControlConfig
}