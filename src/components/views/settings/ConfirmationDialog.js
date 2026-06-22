import React from "react";
import {Dialog, Button} from '@material-ui/core';

const ConfirmationDialog = (props) => {
    return (
        <Dialog
            maxWidth="xs"
            fullWidth={true}
            open={props.open}
            onClose={props.onConfirmDialogClose}
        >
        <div className="pt-24 px-20 pb-8">
            <h4 className="capitalize">Confirm</h4>
            <p>Are you sure to delete?</p>
            <div className="flex flex-space-between pt-8">
                <Button onClick={props.onYesClick} variant="contained" color="primary">
                Yes
                </Button>
                <Button
                onClick={props.onConfirmDialogClose}
                variant="contained"
                color="secondary"
                >
                No
                </Button>
            </div>
        </div>
        </Dialog>
    );
};
export default ConfirmationDialog;