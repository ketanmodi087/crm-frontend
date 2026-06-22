import React, { Component } from "react";
// import $ from "jquery";
import {
    Dialog,
    IconButton,
    Button,
    Icon,
    Tooltip,
    Grid,
    DialogActions,
    FormControl,
    MenuItem,
    TextField,
    Checkbox,
    InputLabel,
    FormControlLabel,
    Grow,
    Select,
    ListSubheader,
    withStyles,
    CircularProgress
} from "@material-ui/core";
import { Link } from "react-router-dom";

import { SingleSelect } from "react-select-material-ui";
import Autocomplete from "@material-ui/lab/Autocomplete";
import {
    MuiPickersUtilsProvider,
    KeyboardTimePicker,
    KeyboardDatePicker,
} from "@material-ui/pickers";
import { Redirect, Route } from "react-router-dom";
import DateFnsUtils from "@date-io/date-fns";
import {
    ValidatorForm,
    TextValidator,
    SelectValidator,
} from "react-material-ui-form-validator";

import { connect } from "react-redux";
import * as actions from "../../../store/actions/index";
import { lastDayOfDecade } from "date-fns";
import InputAdornment from "@material-ui/core/InputAdornment";
import moment from 'moment';

const IconSmall = withStyles(() => ({
    root: {
        fontSize: "1.0rem",
    }
}))(Icon);


const TooltipNew = withStyles((theme) => ({
    tooltip: {
      fontSize: 14,
    },
  }))(Tooltip);

class ImportFixDialog extends Component {
    constructor(props) {
        super(props);

        this.state = {
            name: '',
            filecode:'',
            fullfilename:'',
            type:'',
            afterSubmit:false,
            isLoading: false,
            dateformat: 'MM/DD/YYYY',
            timeZone: 'America/New_York',
            valueToFixArr: [],
            columnToFix: [],
            wrongRowKeys: [],
            uploadedRecords: [],
            selectedFields: [],
            customFields : [],
            

            selectedCurrentCustomField:[],
        };
    }

    componentDidMount(){
        
        this.setState({ 
            valueToFixArr: this.props.valueToFixArr,
            columnToFix: this.props.columnToFix, 
            wrongRowKeys: this.props.wrongRowKeys, 
            uploadedRecords: this.props.uploadedRecords,
            selectedFields: this.props.selectedFields,
            customFields: this.props.customFields, 
        })
        
    }

    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value })  
        console.log(event.target,'target');      
    }

    handleFormSubmit = () => {
        
        // let cust_key = this.findWithAttr(this.state.customFields, 'title', this.state.columnToFix.title);
        // let field = {};
        // if (cust_key != -1) {
        //     field = this.state.customFields[cust_key]; 
        // }
        // let table_col = this.state.columnToFix.table;
        // let uploadedRows = this.state.uploadedRecords['rows'];
        // this.state.wrongRowKeys.map((key)=>{


        //     if (field.fieldtype == 3 || field.fieldtype == 1 || field.fieldtype == 6 || field.fieldtype == 7 ||field.fieldtype == 10){
        //         if (field.id === 20) {
        //             uploadedRows[key][table_col] = this.state[field.fieldkey].values.name;
        //         }else{
        //             console.log(this.state[field.fieldkey],'this.state[field.fieldkey]');
        //             uploadedRows[key][table_col] = this.state[field.fieldkey];
        //         }
                
        //     }
        //     if (field.fieldtype == 4 || field.fieldtype == 5){
        //         if (field.id === 26 || field.id === 19 || field.id === 25) {
        //             uploadedRows[key][table_col] = this.state[field.fieldkey].name;
        //         }else{
                    
        //             uploadedRows[key][table_col] = this.state[field.fieldkey].optionvalue;
        //         }
        //     }
        //     if (field.fieldtype == 8) {
        //         uploadedRows[key][table_col] = moment(this.state[field.fieldkey]).format(this.state.dateformat);
        //     }
            
        // })
        // console.log(uploadedRows);
        // // if (this.props.selectedFields && this.props.selectedFields.length > 0){
        // //     let reqParams = {
        // //         record: this.state.type,
        // //         filename: this.state.name,
        // //         filecode: this.state.filecode,
        // //         fullfilename: this.state.fullfilename,
        // //         columnmapdata: this.props.selectedFields,
        // //     }
        // //     // console.log(reqParams,'reqParams');
            
        // //     this.props.importExcelData(this.props.apolloClient.client, reqParams);
        // //     this.setState({ afterSubmit: true, isLoading: true });
        // // }
    }
    componentWillReceiveProps(props){
        if (props.settingReducer.importExcelData.status){
            this.setState({ isLoading : false });
        }

        if (props.settingReducer.userSettingArray && props.settingReducer.userSettingArray.data) {
            let usersetting = props.settingReducer.userSettingArray.data;

            let format = usersetting.dateformat;
            let timezone = usersetting.timezone;
            this.setState({ dateformat: format, timeZone: timezone })
        } 
    }
    backToImport = () => {
        this.props.backToImport()
    }

    findWithAttr = (array, attr, value) => {
        for (var i = 0; i < array.length; i += 1) {
            if (array[i][attr] == value) {
                return i;
            }
        }
        return -1;
    }

    handleOwnerChange = (values, fieldkey) => {
        this.setState({ [fieldkey]: values })
    }
    handleDateChange = (event, fieldkey) =>{
        this.setState({ [fieldkey]: event })
    }
    handleCheckChange = (event) => {
        this.setState({[event.target.name]: event.target.checked})
    }
    render() {
        let currentDate = new Date();
        let dateofimport = moment(currentDate).format(this.state.dateformat) +' '+ moment(currentDate).format('HH:mm');
        let importby = JSON.parse(localStorage.getItem('user_data_session')).name;
        let fieldsArray = [];
        
        let { open, handleClose, handleMinimize, handleFull, fullScreen, minimizeScreen, data } = this.props;
        
        let { valueToFixArr, columnToFix, wrongRowKeys, uploadedRecords, selectedFields, customFields } = this.state;
        
        let field = {};
        
        let cust_key = this.findWithAttr(customFields, 'title', columnToFix.title);
        if (cust_key != -1) {
            field = customFields[cust_key];
            
            if (field.fieldtype == 3) { //checkbox
                
                fieldsArray.push(<Grid item xs={6} className="checkbox-margin-18">
                    <FormControl className="w-100 input_bx">
                        <SelectValidator
                            ref={ref => data[field.fieldkey] = ref}
                            value={(this.state[field.fieldkey] && this.state[field.fieldkey] != "") ? this.state[field.fieldkey] : 'checked'}
                            onChange={(event) => this.handleChange(event)}
                            name={field.fieldkey}
                            id={field.id}
                            label={field.title}
                            placeholder={field.title}
                            validators="required"
                            errorMessages="This field is required"
                        >
                            <MenuItem className="select-menu-item w-100 input_bx" value={'checked'}>Checked</MenuItem>
                            <MenuItem className="select-menu-item w-100 input_bx" value={'unchecked'}>Un-checked</MenuItem>
                        </SelectValidator>
                    </FormControl>
                </Grid>
                )
            }
            if (field.fieldtype == 4 || field.fieldtype == 5) { //dropdown

                // if (field.fieldtype == '4') {
                    if (field.id === 26 || field.id === 19 || field.id === 25) {  // Visibility, contacttype, country
                        fieldsArray.push(<Grid item xs={6}>
                            <FormControl className="w-100 input_bx">
                                {/* <InputLabel>{field.title}</InputLabel> */}
                                <SelectValidator
                                    ref={ref => data[field.fieldkey] = ref}
                                    value={this.state[field.fieldkey]}
                                    onChange={(event) => this.handleChange(event)}
                                    name={field.fieldkey}
                                    id={field.id}
                                    label={field.title}
                                    validators="required"
                                    errorMessages="This field is required"
                                >
                                    {field.fieldOptions && field.fieldOptions.map((item, key) =>
                                        <MenuItem className="select-menu-item w-100 input_bx" key={item.id} value={item}>{item.name}</MenuItem>
                                    )}
                                    {field.fieldOptions && field.id == "19" &&
                                        <MenuItem className="select-menu-item item-with-link" value={5}><Link to="/settings/contact-types">Customize Contact Types</Link></MenuItem>
                                    }
                                </SelectValidator>
                            </FormControl>
                        </Grid>
                        )
                    }else {
                        fieldsArray.push(<Grid item xs={6}>
                            <FormControl className="w-100 input_bx">
                                {/* <InputLabel>{field.title}</InputLabel> */}
                                <SelectValidator
                                    ref={ref => data[field.fieldkey] = ref}
                                    label={field.title}
                                    // disabled={field.recordcreationdefaultvalue == 3 ? true : false}
                                    value={this.state[field.fieldkey]}
                                    onChange={(event) => this.handleChange(event)}
                                    name={field.fieldkey}
                                    id={field.id}
                                    required={true}
                                    validators={"required"}
                                    errorMessages={"This field is required"}
                                >

                                    {field.fieldOptions && field.fieldOptions.map((item, key) =>
                                        <MenuItem className="select-menu-item w-100 input_bx" key={item.id} value={item}>{item.optionvalue}</MenuItem>
                                    )}

                                </SelectValidator>
                            </FormControl>
                        </Grid>
                        )
                    }
                // }
            }
            
            if (field.fieldtype == 8) { // Date
                var dtFormat = "MM/dd/yyyy";
                var selectedDate = (this.state[field.fieldkey] && this.state[field.fieldkey] != "" ) ? this.state[field.fieldkey] : "";
                
                if (data.state.userSettings != "") {
                    dtFormat = data.state.userSettings.dateformat;
                    dtFormat = dtFormat.replace("DD", "dd").replace("YYYY", "yyyy");
                }
                fieldsArray.push(<Grid item xs={6} >
                    <MuiPickersUtilsProvider utils={DateFnsUtils}>
                        <FormControl className="w-100 input_bx">
                            <KeyboardDatePicker
                                label={field.fieldlabel}
                                format={dtFormat}
                                required={true}
                                placeholder={dtFormat}
                                error={(selectedDate == null || selectedDate == "Invalid Date") ? true : false}
                                value={selectedDate}
                                onChange={(event) => this.handleDateChange(event == "Invalid Date" ? "Invalid Date" : event, field.fieldkey)}
                                KeyboardButtonProps={{
                                    'aria-label': 'change date',
                                }}
                                helperText={selectedDate == null ? "This field is required" : (selectedDate == "Invalid Date") ? "Please enter a valid date." : ""}
                            />
                        </FormControl>
                    </MuiPickersUtilsProvider>
                </Grid>
                )
            }
            if(field.fieldtype == 1 && field.id == 20){

                var nameOwner = [];
                if (this.state[field.fieldkey]) {
                    nameOwner = this.state[field.fieldkey];
                }

                fieldsArray.push(<Grid item xs={6}>
                    <FormControl className="w-100 input_bx">
                        <Autocomplete
                        disableOpenOnFocus
                        forcePopupIcon={false}
                        name={field.fieldkey}
                        options={data.state.usersListArray}
                        getOptionLabel={option => option.name}
                        value={nameOwner.values}
                        name={field.fieldkey}
                        onChange={(event, value) => this.handleOwnerChange({ fieldid: field.id, values: value }, field.fieldkey)}
                        id={field.id}
                        renderInput={params => (
                            <TextValidator
                            {...params}
                            variant="standard"
                            label={"Owner"}
                            fullWidth
                            ref={ref => data[field.fieldkey] = ref}
                            name={field.fieldkey}
                            value={nameOwner && nameOwner.length ? 1 : null}
                            required={ true }
                            validators={(nameOwner == null || nameOwner.length == 0) ? ["required"] : []}
                            errorMessages={(nameOwner == null || nameOwner.length == 0) ? ["This field is required"] : []}
                            />
                        )}
                        />
                    </FormControl>
                </Grid>)
            }
            if (field.fieldtype == 1 && field.id === 21) {//  21- email
                fieldsArray.push(
                    <Grid item xs={6}>
                        <TextValidator
                            ref={ref => data[field.fieldkey] = ref}
                            type="text"
                            id={field.id}
                            placeholder={"Add " + field.fieldkey}
                            className="w-100 input_bx"
                            onChange={(event) => this.handleChange(event)}
                            name={field.fieldkey}
                            value={this.state[field.fieldkey]}
                            validators={["required", "isEmail"]}
                            errorMessages={["This field is required", "Please enter a valid email address."]}
                        />
                    </Grid>
                )
            }
            if (field.fieldtype == 1 && (field.id == 23 || field.id == 24)) {// 23-24- website
                fieldsArray.push(
                    <Grid item xs={6}>
                        <TextValidator
                            ref={ref => data[field.fieldkey] = ref}
                            onChange={(event) => this.handleChange(event)}
                            type="text"
                            id={field.id}
                            placeholder={"Add " + field.fieldkey}
                            className="w-100 input_bx"
                            name={field.fieldkey}
                            value={this.state[field.fieldkey]}
                            validators={"required"}
                            errorMessages={"This field is required"}
                        />
                    </Grid>
                )
            }
            if (field.fieldtype == 6 || field.fieldtype == 7 || field.fieldtype == 10) { //6-7-  number // 10 percentage  
                if (field.fieldtype == '6' || field.fieldtype == '10' || field.fieldtype == '7') {// Number, Currency
                    fieldsArray.push(<Grid item xs={6}>
                        <TextValidator
                            ref={ref => data[field.fieldkey] = ref}
                            type="number"
                            required={true}
                            id={field.id}
                            className="w-100 input_bx"
                            label={field.fieldlabel}
                            onChange={(event) => this.handleChange(event)}
                            name={field.fieldkey}
                            value={this.state[field.fieldkey]}
                            validators={"required"}
                            errorMessages={"This field is required"}
                        />
                    </Grid>)
                }
            }                
        }

        return (
            <ValidatorForm noValidate instantValidate={false} onSubmit={this.handleFormSubmit}>
                <Dialog
                    onClose={handleClose}
                    open={open}
                    maxWidth="md"
                    fullWidth={true}
                    className={`crm-custom-bg-primary custom_dialog ${
                        minimizeScreen && fullScreen ? "alignitemsend-fullscreen" : ""
                        } ${minimizeScreen ? "alignitemsend" : ""} ${
                        fullScreen ? "fullscreen" : ""
                        } crm_dialog_create_template`}
                    disableBackdropClick
                    // disableEscapeKeyDown
                >
                    <div className="d-flex justify-content-between align-items-center pl-16 pr-4 py-4 bg-primary">
                        <h4 className="m-0 text-white">Invalid '{columnToFix.table}' Values</h4>
                        <div className="d-flex">
                            <TooltipNew
                                title={minimizeScreen ? "Normal Screen" : "Minimize Screen"}
                            >
                                <IconButton onClick={handleMinimize}>
                                    <Icon className="text-white">
                                        {minimizeScreen ? "add" : "remove"}
                                    </Icon>
                                </IconButton>
                            </TooltipNew>
                            <TooltipNew title={fullScreen ? "Exit Full Screen" : "Full Screen"}>
                                <IconButton onClick={handleFull}>
                                    <Icon className="text-white">
                                        {fullScreen ? "fullscreen_exit" : "fullscreen"}
                                    </Icon>
                                </IconButton>
                            </TooltipNew>
                            <TooltipNew title="Close">
                                <IconButton onClick={handleClose}>
                                    <Icon className="text-white">clear</Icon>
                                </IconButton>
                            </TooltipNew>
                        </div>
                    </div>
                    <>
                        <div className={`${this.state.isDataLoading ? "dialog-body popupHeightCustom" : "dialog-body"}`} style={{ overflow: "visible" }}>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <span className="text-hint font-size-10" style={{ fontSize: '11px' }}>There are invalid values in the '{columnToFix.table}' column in your import file. Correct the errors below</span>
                                </Grid>

                                <Grid item xs={6}>
                                    <label className="font-weight-500" style={{ fontSize: '12px' }}>Invalid values from your file</label>
                                </Grid>
                                <Grid item xs={6}>
                                    <label className="font-weight-500" style={{ fontSize: '12px' }}>Please update to a valid value</label><br />
                                </Grid>
                            </Grid>
                            {
                                valueToFixArr.map((val) => (
                                    <Grid container spacing={2}>
                                        <Grid item xs={6}>
                                            <span style={{ fontSize: '11px' }}>{val}</span><br />
                                            <span style={{ fontSize: '11px', color: 'red' }}>Invalid {columnToFix.table}</span>
                                        </Grid>

                                        {fieldsArray}
                                    </Grid>
                                ))
                            }
                        </div>
                        <DialogActions className="dialog-action">
                            <Button variant="contained" onClick={handleClose}>Cancel</Button>
                            <Button  variant="contained" type="submit" color={this.state.isSubmitDisable ? "default" : "primary"}>Save</Button>
                        </DialogActions>
                    </>
                </Dialog>
            </ValidatorForm>
        );
    }
}
const mapStateToProps = (state) => ({
    settingReducer: state.settingReducer,
    apolloClient: state.apolloClient,
});
const mapDispatchToProps = (dispatch) => {
    return {
        importExcelData: (client, req) => { dispatch(actions.importExcelData(client, req)) },
    };
};
export default connect(mapStateToProps, mapDispatchToProps)(ImportFixDialog);
