import React, { Component } from "react";
import { Checkbox, Typography, Card, Grid, Button } from "@material-ui/core";
import { Table } from 'antd';
import BusinessIcon from '@material-ui/icons/Business';
import AttachMoneyIcon from '@material-ui/icons/AttachMoney';
import PersonIcon from '@material-ui/icons/Person';
import { DropzoneArea } from 'material-ui-dropzone'
import { ExcelReader } from './ExcelReader'
import TableComponent from './TableComponent'
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import ImportDialog from './ImportDialog';

import * as actions from '../../../store/actions/index';
import { connect } from "react-redux";
import { compose } from 'redux';

class UploadPeople extends Component {
    constructor(props) {
        super(props);
        this.state = {
            files: [],
            uploadedRecords: [],
            customFields: [],
            selectedFields: [],
            submitData: [],
            fileName:"",
            selectedAutocomplete:[],
            samplefilelink: '',
            checkbox_exclude: true,

            shouldOpenImportDialog: false,
            minimizeImportDialog: false,
            FullImportDialog: false,
        };
        // let grid_view = document.getElementsByClassName('ag-body-viewport');
    }

    componentDidMount() {
        let params_customfield = { typeId: 2 }
        this.props.customFieldList(this.props.apolloClient.client, params_customfield);
    }

    componentWillReceiveProps(props) {
        if (props.settingReducer.importDataFile.filename) {
            // console.log(props.settingReducer.importDataFile.filename, 'props.settingReducer');
            this.setState({ fileName: props.settingReducer.importDataFile.filename });
        }

        if (props.settingReducer.sampleImportFile.data) {
            this.setState({ samplefilelink: props.settingReducer.sampleImportFile.data.message })
            if (this.state.samplefilelink != props.settingReducer.sampleImportFile.data.message) {
                window.open(props.settingReducer.sampleImportFile.data.message, '__blank');
            }
        }

        if (props.settingReducer.contactCustomFieldList && props.settingReducer.contactCustomFieldList.data) {
            var customFields = [];

            props.settingReducer.contactCustomFieldList.data.map((field) => {
                if (field.fieldkey == "phones" || field.fieldkey == "websites" || field.fieldkey == "social" || field.fieldkey == "email") {
                    field.options.map((option) => {
                        customFields.push({ id: parseFloat(field.id), title: option.optionvalue, type: option.optionvalue });
                    });
                } else if (field.fieldkey == "name"){
                    customFields.push({ id: parseFloat(field.id), title: "First Name", type: "firstname" });
                    customFields.push({ id: parseFloat(field.id), title: "Last Name", type: "lastname" });
                } else {
                    customFields.push({ id: parseFloat(field.id), title: field.fieldlabel, type: "" });
                }
            })

            customFields.push({ id: 25, title: 'Street', type: "street" });
            customFields.push({ id: 25, title: 'City', type: "city" });
            customFields.push({ id: 25, title: 'State', type: "state" });
            customFields.push({ id: 25, title: 'Country', type: "country" });
            customFields.push({ id: 25, title: 'Postal Code', type: "zipcode" });
            customFields.push({ id: 0, title: 'Created At', type: "createdat" });

            this.setState({ customFields })
        }

    }

    openImportDialog = () => {
        this.setState({ shouldOpenImportDialog: true });
    };
    handleImportDialogClose = () => {
        this.setState({ shouldOpenImportDialog: false, FullImportDialog: false, minimizeImportDialog: false });
    };
    handleImportDialogMinimize = () => {
        this.setState(oldStateminimizeImportDialog => ({ minimizeImportDialog: !oldStateminimizeImportDialog.minimizeImportDialog }));
        this.setState({ FullImportDialog: false })
    };
    handleImportDialogFull = () => {
        this.setState(oldStateFullImportDialog => ({ FullImportDialog: !oldStateFullImportDialog.FullImportDialog }));
        this.setState({ minimizeImportDialog: false })
    };

    downloadSampleFile = () => {
        var req = { recordtypeid: 2, type: this.props.match.params.id.toLowerCase() }
        this.props.sampleFileExport(this.props.apolloClient.client, req);
    }

    backToImport = () => {
        this.props.history.push('/settings/import-data/');
    }

    handleChange(files) {
        if (files && files[0]) {
            this.setState({
                files: files[0]
            }, function () {
                var req = {
                    record: 'contact',
                    fileInput: files[0],
                }
                this.props.importDataFile(this.props.apolloClient.client, req);

                ExcelReader(files[0]).then((data) => {
                    this.setState({ uploadedRecords: data, originalData: data }, this.forceUpdate());

                    let selectedFields = this.getNewColumnRowArray(data, false);
                    this.checkValidation(selectedFields, data);
                    this.setState({ selectedFields });
                }).catch((error) => {
                });
            })
        }
    }

    checkValidation = (selectedFields, excelRows) => {
        if (this.findWithAttr(selectedFields, 'table', 'First Name') != -1) {
            excelRows['rows'].map((row) => {
            });
            return
        }
    }

    findWithAttr = (array, attr, value) => {
        for (var i = 0; i < array.length; i += 1) {
            if (array[i][attr] == value) {
                return i;
            }
        }
        return -1;
    }

    getNewColumnRowArray = (currentArray) => {
        
        let selectedFields = [];
        let selectedAutocomplete = [];
        
        let customfields = this.state.customFields;

        currentArray['cols_arr'] && currentArray['cols_arr'].map((col) => {

            let found = this.findWithAttr(customfields, 'title', col.field);
            if (found != -1) {
                selectedFields.push({ table: col.field, fieldId: customfields[found].id, title: customfields[found].title, type: customfields[found].type, isFix: false, ignore: false });
                selectedAutocomplete.push({ name: col.field, value: customfields[found].title })
            }
            else{
                selectedFields.push({ table: col.field, fieldId: "", title: "", type: "", isFix: false, ignore: true });
            }
        })

        return selectedFields;
    }

    OnScroll = () => {

        var scrollTable = document.getElementsByClassName('ag-body-horizontal-scroll-viewport');

        var div1 = document.getElementById("crm-container-import-modules");
        div1.scrollLeft = scrollTable[0].scrollLeft;
        scrollTable[0].scrollLeft = div1.scrollLeft;     

    }

    handleAutoChange = (event, values, tableField) => {
        
        let selectedFields = this.state.selectedFields;
        let selectedAutocomplete = this.state.selectedAutocomplete;

        if (values != "") {

            let field = this.findWithAttr(this.state.customFields, 'title', values);
            
            if ((field != -1)) {
                let selectedField = this.state.customFields[field];
                let tablefieldkey = this.findWithAttr(selectedFields, 'table', tableField);
            
                if (tablefieldkey == -1){
                    selectedFields.push({ table: tableField, fieldId: selectedField.id, title: selectedField.title, type: selectedField.type, isFix: false, ignore: false })
                }else{  
                    selectedFields[tablefieldkey].table = tableField;
                    selectedFields[tablefieldkey].fieldId = selectedField.id;
                    selectedFields[tablefieldkey].title = selectedField.title;
                    selectedFields[tablefieldkey].type = selectedField.type;
                    selectedFields[tablefieldkey].isFix = false;
                    selectedFields[tablefieldkey].ignore = false;
                }
            }
        }
        else {
            let tablefieldkey = this.findWithAttr(selectedFields, 'table', tableField);
            if (tablefieldkey != -1) {
                selectedFields[tablefieldkey].table = tableField;
                selectedFields[tablefieldkey].fieldId = "";
                selectedFields[tablefieldkey].title = "";
                selectedFields[tablefieldkey].type = "";
                selectedFields[tablefieldkey].isFix = false;
                selectedFields[tablefieldkey].ignore = true;
            }
        }
        this.setState({ selectedFields });

    }

    handleSubmitExcelData = () => {
        let reqParams = {
            record: 'contact',
            filename: this.state.fileName,
            columnmapdata: this.state.selectedFields
        }
        this.props.importExcelData(this.props.apolloClient.client, reqParams);

        setTimeout(() => {
            this.backToImport();
        }, 4000);
    }

    handleExlude = (event) => {
        this.setState({ checkbox_exclude: event.target.checked });
        let uploaded = [];
        let columns = [];
        let rows = [{}];
        if (event.target.checked === false) {
            this.state.originalData['cols_arr'].map((col, index) => {
                columns.push({
                    headerName: 'column' + (index + 1),
                    field: col.field,
                    width: 170
                });
                rows[0][col.field] = col.field;
            });
            uploaded['cols_arr'] = columns;
            uploaded['rows'] = [...rows, ...this.state.originalData['rows']];
            this.setState({ uploadedRecords: uploaded });
        } else {
            this.setState({ uploadedRecords: this.state.originalData });
        }
    }

    render() {
        
        let { uploadedRecords, customFields, selectedFields, shouldOpenImportDialog } = this.state;
        let autocompletefields = [];

        (uploadedRecords && uploadedRecords['cols_arr']) &&
            uploadedRecords['cols_arr'].map((col) => {
                let selectedFields = [];
                let found = this.findWithAttr(customFields, 'title', col.field);
                selectedFields = (found != -1) && customFields[found];

                autocompletefields.push(<div className="module">
                    <Autocomplete
                        freeSolo
                        id="free-solo-2-demo"
                        onInputChange={(event, values, tableField) => this.handleAutoChange(event, values, col.field)}
                        disableClearable
                        name={col.field}
                        onChange={(event, values, tableField) => this.handleAutoChange(event, values, col.field)}
                        // onBlur={(event, values, tableField) => this.handleAutoChange(event, selectedFields.title, col.field)}
                        value={selectedFields.title}
                        options={customFields.map((option) => option.title)}
                        renderInput={(params) => (
                            <TextField
                                {...params}
                                label="Select Field"
                                margin="normal"
                                value={selectedFields.title}
                                InputProps={{ ...params.InputProps, type: 'search' }}
                            />
                        )}
                    />
                </div>)
            })

        return (
            <React.Fragment>
                <div className="v_scroll crm-custom-importdata-settings">
                    <div className="mb-40">
                        <Typography className="p-10" variant="h5" color="inherit">Import Contacts - {this.props.match.params.id}</Typography>
                        <Typography className="text-hint p-10" variant="p">
                            Import data into Copper from Google Contacts, CSV files, or Excel files.
                        </Typography>
                    </div>
                    {(uploadedRecords['rows'] && uploadedRecords['rows'].length > 0 && this.state.fileName.length > 0) ?
                        <Card className="p-20 mb-10 ">
                            <Typography className="font-weight-500 p-10" variant="p" color="inherit">Step 3: Match your CSV fields to Copper fields</Typography>
                            <br />
                            <Typography className="text-hint p-10" variant="p" color="inherit">Here is a preview of your data file. Match the columns in your file to your Copper fields.</Typography>
                            <Grid container spacing={2} className="mb-10 mt-30 import-buttons">
                                <Grid item md={12}>
                                    <Checkbox
                                        checked={this.state.checkbox_exclude}
                                        onChange={event => this.handleExlude(event)}
                                        value="checkbox_exclude"
                                        color="primary"
                                    />
                                    <label>Exclude the first row.</label>

                                    {/* <Checkbox
                                        checked={this.state.checkbox_ignore}
                                        // onChange={event => this.handleIgnore(event, 'checkbox_ignore')}
                                        value="checkbox_ignore"
                                        color="primary"
                                    />
                                    <label>Ignore all unselected fields.</label> */}

                                    {/* <Checkbox
                                            checked={this.state.checkbox_reminder_email1}
                                            onChange={event => this.handleCheckBoxChange(event, 'checkbox_reminder_email1')}
                                            value="checkbox_reminder_email1"
                                            color="primary"
                                        />
                                        <label>Manage matching records.</label> */}
                                </Grid>
                            </Grid>
                            <Grid container spacing={2} className="mb-10 mt-30 import-buttons">
                                {/* <Grid item md={12}>
                                        <TableComponent data={uploadedRecords} />
                                    </Grid> */}
                                <div id="container" className="crm-container-import">
                                    <div onScroll={this.OnScroll} id="crm-container-import-modules" className="crm-container-import-modules">
                                        {autocompletefields}
                                    </div>
                                </div>
                                <Grid item md={12} onScroll={this.OnScroll}>
                                    <TableComponent data={uploadedRecords} />
                                </Grid>
                            </Grid>
                            <Button color="primary" variant="contained" className="pull-right" onClick={this.openImportDialog}>Continue Import</Button>
                        </Card>
                        :
                        <Card className="p-20 mb-10 ">
                            <Typography className="font-weight-500 p-10" variant="p" color="inherit">Step 2: Choose your Excel file to import</Typography>
                            <Grid container spacing={2} className="mb-10 mt-30 import-buttons">
                                <Grid item md={8}>
                                    {/* <ExcelReader files={this.state.files} /> */}
                                    <DropzoneArea
                                        filesLimit={1}
                                        showPreviewsInDropzone={false}
                                        acceptedFiles={[".csv, text/csv, .xlsx, .xls, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel, application/csv, text/x-csv, application/x-csv, text/comma-separated-values, text/x-comma-separated-values"]}
                                        maxFileSize={5000000}
                                        showAlerts={false}
                                        onChange={this.handleChange.bind(this)}
                                    />
                                </Grid>
                                <Grid item md={4} className={'text-left'}>
                                    <div><Typography className="font-weight-500 " variant="p" color="inherit">Need help formatting your Excel file?</Typography></div>
                                    <div>
                                        <Typography className="text-hint" variant="p">
                                            Download our <a className="cursor_poiter default-template-link" onClick={this.downloadSampleFile}>pre-formatted Excel template</a> and follow the formatting for the best results.
                                        </Typography>
                                    </div>
                                </Grid>
                            </Grid>
                            <Button onClick={this.backToImport} color="secondary" >Cancel</Button>
                        </Card>
                    }
                </div>


                {
                    shouldOpenImportDialog &&
                    (
                        <ImportDialog
                            handleClose={this.handleImportDialogClose}
                            open={shouldOpenImportDialog}
                            handleMinimize={this.handleImportDialogMinimize}
                            handleFull={this.handleImportDialogFull}
                            minimizeScreen={this.state.minimizeImportDialog}
                            fullScreen={this.state.FullImportDialog}
                            fullfilename={this.state.fileName}
                            selectedFields={this.state.selectedFields}
                            backToImport={this.backToImport}
                        />
                    )
                }

            </React.Fragment>
        );
    }
}

const mapStateToProps = state => {
    return {
        contactReducer: state.contactReducer,
        settingReducer: state.settingReducer,
        apolloClient: state.apolloClient
    };
};

const mapDispatchToProps = dispatch => {
    return {
        customFieldList: (client, request) => { dispatch(actions.customFieldList(client, request)) },
        importDataFile: (client, req) => { dispatch(actions.importDataFile(client, req)) },
        importExcelData: (client, req) => { dispatch(actions.importExcelData(client, req)) },
        sampleFileExport: (client, req) => { dispatch(actions.sampleFileExport(client, req)) },
    };
};

export default compose(connect(mapStateToProps, mapDispatchToProps))(UploadPeople);
