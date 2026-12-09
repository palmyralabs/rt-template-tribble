import { createErrorHandlerFactory, SummaryPopupGrid } from "../../../src/main";
import { ColumnDefinition, FieldGroupContainer } from "@palmyralabs/rt-forms";
import { NumberField, TextField } from "../../form";
import { PopupGridControls } from "../../../src/palmyra/template/popup/PopupGridControls";
import { useDemoConfig, StoreScope } from "../../config/DemoConfigContext";
import { Button, Modal } from "@mantine/core";
import { FiAlertTriangle } from "react-icons/fi";


function DialogGrid(props: any) {
    const { grids } = useDemoConfig();

    const fields: ColumnDefinition[] = [
        {
            attribute: "name",
            name: "District",
            label: "District",
            searchable: true,
            sortable: true,
            type: "string"
        },
        {
            attribute: "code",
            name: "Population",
            label: "Population",
            searchable: true,
            sortable: true,
            type: "number"
        }
    ];

    const Formlet = () => {

        return (<>
            <FieldGroupContainer>
                <TextField attribute="name" label="District" />
                <NumberField attribute="code" label="Population" />
            </FieldGroupContainer>
        </>)
    }

    // const endPoint: IEndPoint = {
    //     get: 'district/{id}.json',
    //     query: 'district/SummaryData.json', put: 'district/{id}.json',
    //     post: 'district/new.json'
    // }

    const endPoint = grids.dialogGrid.endpoint;
    const d = <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>left</div>
        <div>right</div>
    </div>

    const onSaveFailure = (error: any) => {
        console.error("Save failed:", error);
        // You can add additional logic here to handle the error, such as displaying a notification to the user.
    }

    const onFetchFailure = (err: any) => {
        console.log('[grid GET failed]',
            err.response?.status,          // 400, 401, 404, 500…
            err.response?.data,            // your API's error body
            err.config?.url                // the URL that failed
        );
    }


    return (
        <StoreScope baseUrl={grids.dialogGrid.baseUrl}>
            <div className="py-grid-container">
                <SummaryPopupGrid popup="dialog"
                    size="xl"
                    confirmUnsavedChanges
                    unsavedMessage="You have unsaved changes in this popup. Discard them?xfd"
                    unsavedConfirm={({ open, title, message, onConfirm, onCancel }) => (
                        <Modal opened={open} onClose={onCancel} title={title} centered zIndex={1200} size="sm">
                            <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '4px 0 10px' }}>
                                <FiAlertTriangle size={22} color="#e8590c" />
                                <span style={{ fontSize: 14, lineHeight: 1.5 }}>{message}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 8 }}>
                                <Button variant="default" size="sm" onClick={onCancel}>Keep editing</Button>
                                <Button color="orange" size="sm" onClick={onConfirm}>Discard</Button>
                            </div>
                        </Modal>
                    )}
                    NewFormlet={Formlet} EditFormlet={Formlet}
                    columns={fields}
                    pageName={props.pageName} errorText={"jhjh"}
                    onSaveFailure={onSaveFailure}
                    onFetchFailure={onFetchFailure}
                    title={{ grid: "Pops grid", new: "New Pop", edit: "Edit Pop" }}
                    options={{ endPoint }} />
            </div>
        </StoreScope>
    );
}

export default DialogGrid;