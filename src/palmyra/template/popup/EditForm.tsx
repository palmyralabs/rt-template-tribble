import { FC, RefObject, useContext } from "react";
import { IOptions } from "../Types";
import { ErrorVariant, ISaveForm, PalmyraEditForm, StoreFactoryContext } from "@palmyralabs/rt-forms";
import { ErrorHandler } from "@palmyralabs/palmyra-wire";


interface IFormInput {
    options: IOptions,
    id: string,
    FORMLET: FC,
    onQueryFailure: ErrorHandler,
    handleKeyPress: (event: any) => void,
    setValid: (s: any) => void,
    formRef: RefObject<ISaveForm>
    customDataSection?: any
    errorVariant?: ErrorVariant
    onQueryData?: (data: any) => any
}

function EditForm(props: IFormInput) {
    const storeFactory = useContext(StoreFactoryContext);
    const id = props.id;
    const { handleKeyPress, setValid, formRef } = props;
    const Children = props.FORMLET;
    return (
        <form onKeyDown={handleKeyPress}>
            {props.customDataSection}
            <PalmyraEditForm onValidChange={setValid} ref={formRef} storeFactory={storeFactory}
                {...props.options} id={id} errorVariant={props.errorVariant}
                onQueryData={props.onQueryData} onQueryFailure={props.onQueryFailure}>
                <Children />
            </PalmyraEditForm>
        </form>
    );
}

export { EditForm };