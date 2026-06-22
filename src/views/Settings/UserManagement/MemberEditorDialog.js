import React, { Component } from "react";
import {
  Dialog,
  Button,
  Grid,
  FormControlLabel,
  Checkbox,
  FormControl, Select, InputLabel, MenuItem
} from "@material-ui/core";
import { ValidatorForm, TextValidator } from "react-material-ui-form-validator";
// import IntegrationSelect from './Select';
import { connect } from "react-redux";
import * as actionCreators from '../../../store/actions/index';

class MemberEditorDialog extends Component {
  
  state = {
    name: "",
    email: "",
    phone: "",
    balance: "",
    age: "",
    company: "",
    address: "",
    isActive: false,
    checkbox_system_admin: 0,
    checkbox_google_sync: 0,
    checkbox_data_export: 0,
    checkbox_dropbox: 0,
    select_team_value: '',
    select_role_value: '',
    uid: 0,
    isDisabled: false
  };

  componentDidMount() {

    let teamSuggestions = [
      { label: "Team1" },
      { label: "Team2" },
      { label: "Team3" }
    ].map(teamSuggestions => ({
      value: teamSuggestions.label,
      label: teamSuggestions.label
    }));

    let roleSuggestions = [
      { label: "Role1" },
      { label: "Role2" },
      { label: "Role3" }
    ].map(teamSuggestions => ({
      value: teamSuggestions.label,
      label: teamSuggestions.label
    }));
    this.setState({ select_team_data: teamSuggestions })

    this.setState({ select_role_data: roleSuggestions })

  }

  handleChange = (event, source) => {
    event.persist();
    this.setState({
      [event.target.name]: event.target.value
    });
  };

  handleBlur = (event,ref) => {
    console.log("this[ref]", this[ref]);
    
    this[ref].validate(event.target.value);
}
  handleCheckBoxChange = (event, name) => {
    event.persist();
    this.setState({ [name]: event.target.checked });
  };
  handleFormSubmit = () => {
    let session_data = JSON.parse(localStorage.getItem('user_data_session'));
    let googlesync = 0;
    let systemadmin = 0;
    let dataexport = 0;
    let dropbox = 0;
    if (this.state.checkbox_system_admin === true) {
      systemadmin = 1;
    }
    if (this.state.checkbox_google_sync === true) {
      googlesync = 1;
    }
    if (this.state.checkbox_data_export === true) {
      dataexport = 1;
    }
    if (this.state.checkbox_dropbox === true) {
      dropbox = 1;
    }
    const send_data = ({
      name: this.state.name,
      email: this.state.email,
      googlesync: googlesync,
      systemadmin: systemadmin,
      dataexport: dataexport,
      dropbox: dropbox,
      companyid: session_data.companyId
    });
    if (this.props.uid !== undefined && this.props.uid != 0) {
      let edit_user_id = ({ userid: this.props.uid });
      let newstate = Object.assign(send_data, edit_user_id);
      this.props.saveEditUser(newstate);
    } else {
      this.props.settingAddUser(send_data);
    }
    this.props.handleClose();
  };

  componentWillMount() {
    this.setState({ isDisabled: false })
    if (this.props.uid !== undefined && this.props.uid != 0) {
      let send_data = ({ userid: this.props.uid });
      this.props.getUserById(send_data);
      this.setState({ isDisabled: true })
    }
  }
  componentWillReceiveProps(props) {
    if (this.props.uid !== undefined && this.props.uid != 0) {
      this.setState({
        email: props.settingReducer.userListById.data.email,
        name: props.settingReducer.userListById.data.name,
        checkbox_data_export: props.settingReducer.userListById.data.dataexport,
        checkbox_dropbox: props.settingReducer.userListById.data.dropbox,
        checkbox_google_sync: props.settingReducer.userListById.data.googlesync,
        checkbox_system_admin: props.settingReducer.userListById.data.systemadmin,
      })
    }
  }

  render() {
    let {
      name,
      email
    } = this.state;
    let { open, handleClose } = this.props;
    return (
      <Dialog onClose={handleClose} open={open}>
        <div className="p-24">
          <h4 className="mb-20">Edit new user</h4>
          <ValidatorForm ref="form" onSubmit={this.handleFormSubmit}>
            <Grid className="mb-16" container spacing={4}>
              <Grid item sm={6} xs={12}>
                <TextValidator
                   ref={ref => this['name'] = ref}
                   onBlur={(event)=>this.handleBlur(event,'name')}
                  className="w-100 mb-16"
                  label="Name"
                  onChange={this.handleChange}
                  type="text"
                  name="name"
                  value={name}
                  validators={["required"]}
                  errorMessages={["this field is required"]}
                  autoComplete='off'
                />
                <FormControl className="w-100 input_bx">
                  <InputLabel>Team Size</InputLabel>
                  <Select
                                           ref={ref => this['select_team_value'] = ref}

                    name="select_team_value"
                    value={this.state.select_team_value}
                    onChange={this.handleChange}
                  >
                    {this.state.select_team_data && this.state.select_team_data.map((opt) => {
                      return <MenuItem className="select-menu-item" value={opt}>{opt.label}</MenuItem>
                    })}
                  </Select>
                </FormControl>

              </Grid>
              <Grid item sm={6} xs={12}>
                <TextValidator
                  ref={ref => this['email'] = ref}
                  onBlur={(event)=>this.handleBlur(event,'email')}

                  className="w-100 mb-16"
                  label="Email"
                  onChange={this.handleChange}
                  type="email"
                  name="email"
                  value={email}
                  validators={["required", 'isEmail']}
                  errorMessages={["this field is required", "email is not valid"]}
                  autoComplete='off'
                  disabled={this.state.isDisabled}
                />
                <FormControl className="w-100 input_bx">
                  <InputLabel>select role</InputLabel>
                  <Select
                                           ref={ref => this['select_role_value'] = ref}

                    name="select_role_value"
                    value={this.state.select_role_value}
                    onChange={this.handleChange}
                  >
                    {this.state.strengthData && this.state.strengthData.map((opt) => {
                      return <MenuItem className="select-menu-item" value={opt}>{opt.value}</MenuItem>
                    })}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                Note:users not added to team will have access to all entities,reports and dashboards and will only be able to see records owned by themselves.
              </Grid>
              <Grid item xs={12}>
                <h5>Privileges</h5>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={this.state.checkbox_system_admin}
                      onChange={event => this.handleCheckBoxChange(event, 'checkbox_system_admin')}
                      value="checkbox_system_admin"
                      color="primary"
                    />
                  }
                  label="system admin"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={this.state.checkbox_google_sync}
                      onChange={event => this.handleCheckBoxChange(event, 'checkbox_google_sync')}
                      value="checkbox_google_sync"
                      color="primary"
                    />
                  }
                  label="google sync"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={this.state.checkbox_data_export}
                      onChange={event => this.handleCheckBoxChange(event, 'checkbox_data_export')}
                      value="checkbox_data_export"
                      color="primary"
                    />
                  }
                  label="Data export"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={this.state.checkbox_dropbox}
                      onChange={event => this.handleCheckBoxChange(event, 'checkbox_dropbox')}
                      value=""
                      color="primary"
                    />
                  }
                  label="Drop Box"
                />
              </Grid>
            </Grid>
            <Grid>
            </Grid>
            <div className="flex flex-space-between flex-middle">
              <Button variant="contained" color="primary" type="submit">
                Save
              </Button>
              <Button onClick={() => this.props.handleClose()}>Cancel</Button>
            </div>
          </ValidatorForm>
        </div>
      </Dialog>
    );
  }
}

const mapStateToProps = state => ({
  settingReducer: state.settingReducer,
});
const mapDispatchToProps = dispatch => {
  return {
    settingAddUser: (data) => dispatch(actionCreators.settingAddUser(data)),
    getUserById: (id) => dispatch(actionCreators.getUserById(id)),
    saveEditUser: (data) => dispatch(actionCreators.saveEditUser(data))
  }
}
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(MemberEditorDialog);
