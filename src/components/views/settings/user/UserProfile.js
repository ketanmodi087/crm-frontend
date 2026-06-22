import React, { Component } from "react";
import {
  Dialog,
  Button,
  Grid,
  FormControlLabel,
  Checkbox,
  Divider,
  MenuItem,
  Paper,
  withStyles,
  TextField
} from "@material-ui/core";
import deburr from "lodash/deburr";
import Avatar from '@material-ui/core/Avatar';
import { ValidatorForm, TextValidator } from "react-material-ui-form-validator";
import IntegrationSelect from '../Select';
import { connect } from "react-redux";
import * as actionCreators from '../../../../store/actions/index';
//import CountryAutoSuggest from "../../common/CountryAutoSuggestNew";
import match from "autosuggest-highlight/match";
import Autosuggest from "react-autosuggest";
import parse from "autosuggest-highlight/parse";
//import { makeStyles } from '@material-ui/core/styles';

const suggestions = [
  { label: "Afghanistan" },
  { label: "Aland Islands" },
  { label: "Albania" },
  { label: "Algeria" },
  { label: "American Samoa" },
  { label: "Andorra" },
  { label: "Angola" },
  { label: "Anguilla" },
  { label: "Antarctica" },
  { label: "Antigua and Barbuda" },
  { label: "Argentina" },
  { label: "Armenia" },
  { label: "Aruba" }
];

const capitalize = (s) => {
  if (typeof s !== 'string') return ''
  return s.charAt(0).toUpperCase() + s.slice(1)
}



const styles = theme => ({
  root: {
    display: 'flex',

  },
});

class UserProfile extends Component {
  constructor(props) {
    super(props);
  }
  state = {
    uid: ''
  };

  componentDidMount() {

    let teamSuggestions = [
      { label: "Ram" },
      { label: "Shyam" },
      { label: "Shiv" }
    ].map(teamSuggestions => ({
      value: teamSuggestions.label,
      label: teamSuggestions.label
    }));

    let countries = [
      { label: "Afghanistan" },
      { label: "Aland Islands" },
      { label: "Albania" },
      { label: "Algeria" },
      { label: "American Samoa" },
      { label: "Andorra" },
      { label: "Angola" },
      { label: "Anguilla" },
      { label: "Antarctica" },
      { label: "Antigua and Barbuda" },
      { label: "Argentina" },
      { label: "Armenia" },
      { label: "Aruba" }
    ].map(countries => ({
      value: countries.label,
      label: countries.label
    }));
    this.setState({ select_country_data: countries })

    // this.setState({select_role_data:roleSuggestions})

  }

  handleChange = (event, source) => {
    event.persist();
    this.setState({
      [event.target.name]: event.target.value
    });
  };
  handleCheckBoxChange = (event, name) => {
    event.persist();
    this.setState({ [name]: event.target.checked });
  };
  handleFormSubmit = () => {

    console.log("herereerr", this.state)
    let sendData = {
      userid: this.state.uid,
      name: this.state.name,
      title: this.state.title,
      phoneno: this.state.phoneno,
      address: this.state.address,
      country: this.state.country.value,
      state: this.state.state,
      pincode: this.state.pincode
    }
    //console.log("user==",sendData)
    //UpdateDetail/UserUpdate
    this.props.updateUser(sendData);

  };

  componentWillMount() {
    console.log("herereerr=====>>", localStorage.removeItem('profile_country_value'));
    let sessionData = JSON.parse(localStorage.getItem('user_data_session'))
    this.props.getUserById(({ userid: sessionData.id }))
  }
  componentWillReceiveProps(props) {
    console.log(props.settingReducer.userListById)
    let userData = props.settingReducer.userListById;
    if (userData.data !== undefined) {
      console.log("userDatadataname", userData.data.name)
      this.setState({
        uid: userData.data.id,
        userName: userData.data.name.toUpperCase(),
        name: userData.data.name,
        email: userData.data.email,
        phoneno: userData.data.phoneno,
        address: userData.data.address,
        pincode: userData.data.pincode,
        country: userData.data.country,
        state: userData.data.state,
        title: capitalize(userData.data.title),
        countryValue: userData.data.country,
        profileImage: "https://kanhacrm.xyz:3001/uploads/" + userData.data.profileimage
      })
    }
  }
  handleSuggestionChange = (event) => {
    const inputValue = deburr(event.target.value.trim()).toLowerCase();
    const inputLength = inputValue.length;
    let count = 0;
    return inputLength === 0
      ? []
      : suggestions.filter(suggestion => {
        // console.log(suggestion)
        console.log("suggess===>>", suggestion.label.slice(0, inputLength).toLowerCase())
        const keep =
          count < 5 &&

          suggestion.label.slice(0, inputLength).toLowerCase() === inputValue;

        if (keep) {
          count += 1;
        }

        if (keep == true) {
          console.log("true suggestion==>", suggestion.label)
        }

        console.log("=====>", keep)
        // return keep;
      });



    //console.log("hererrerer",suggestions.label)

    //console.log('hererrerer',match(suggestions.label, event.target.value))
    // suggestions.map((val, index) => {
    //   console.log(val.label,"======",index);
    // })
  }

  //  renderSuggestion(suggestion, { query, isHighlighted }) {
  //   const matches = match(suggestion.label, query);
  //   const parts = parse(suggestion.label, matches);

  //   return (
  //     <MenuItem selected={isHighlighted} component="div">
  //       <div>
  //         {parts.map(part => (
  //           <span
  //             key={part.text}
  //             style={{ fontWeight: part.highlight ? 500 : 400 }}
  //           >
  //             {part.text}
  //           </span>
  //         ))}
  //       </div>
  //     </MenuItem>
  //   );
  // }

  render() {
    let {
      name,
      email,
      title,
      phoneno,
      pincode,
      state,
      address
    } = this.state;
    let { open, handleClose } = this.props;
    let classes = styles();
    return (

      <div className="p-24">
        <div className={classes.root}>
          <Avatar alt="Cindy Baker" src={this.state.profileImage} />
        </div>
        <h4 className="mb-20">{this.state.userName}</h4>
        <p>{this.state.title}</p>

        <ValidatorForm ref="form" onSubmit={this.handleFormSubmit}>
          <Grid className="mb-16" container spacing={4}>
            <Grid item sm={6} xs={12}>
              <TextValidator
                className="w-100 mb-16"
                placeholder="Name"
                onChange={this.handleChange}
                type="text"
                name="name"
                value={name}
                validators={["required"]}
                errorMessages={["this field is required"]}
                autoComplete='off'
              />

              <TextValidator
                className="w-100 mb-16"
                placeholder="PhoneNo"
                onChange={this.handleChange}
                type="text"
                name="phoneno"
                value={phoneno}
                validators={["required"]}
                errorMessages={["this field is required"]}
                autoComplete='off'
              />

            </Grid>
            <Grid item sm={6} xs={12}>
              <TextValidator
                className="w-100 mb-16"
                placeholder="Email"
                onChange={this.handleChange}
                type="email"
                name="email"
                value={email}
                validators={["required", 'isEmail']}
                errorMessages={["this field is required", "email is not valid"]}
                autoComplete='off'
                disabled={true}
              />

              <TextValidator
                className="w-100 mb-16"
                placeholder="Title"
                onChange={this.handleChange}
                type="text"
                name="title"
                value={title}
                validators={["required"]}
                errorMessages={["this field is required"]}
                autoComplete='off'
              />

            </Grid>

            <Grid item sm={6} xs={12}>

              <TextValidator
                className="w-100 mb-16"
                placeholder="address"
                onChange={this.handleChange}
                type="text"
                name="address"
                value={address}
                validators={["required"]}
                errorMessages={["this field is required"]}
                autoComplete='off'
              />


            </Grid>

            <Grid item sm={6} xs={12}>

              <TextValidator
                className="w-100 mb-16"
                placeholder="pincode"
                onChange={this.handleChange}
                type="text"
                name="pincode"
                value={pincode}
                validators={["required"]}
                errorMessages={["this field is required"]}
                autoComplete='off'
              />
            </Grid>

            <Grid item sm={6} xs={12}>
              <IntegrationSelect className="w-100 mb-16" key_s="country" all_data={this} data={this.state.select_country_data} title='country' />
            </Grid>
            <Grid item sm={6} xs={12}>

              <TextValidator
                className="w-100 mb-16"
                placeholder="state"
                onChange={this.handleChange}
                type="text"
                name="state"
                value={state}
                validators={["required"]}
                errorMessages={["this field is required"]}
                autoComplete='off'
              />
            </Grid>
          </Grid>
          <Grid>
          </Grid>
          <div className="flex flex-space-between flex-middle">
            <Button variant="contained" color="primary" type="submit">
              Save
              </Button>

          </div>
        </ValidatorForm>
      </div>

    );
  }
}

const mapStateToProps = state => ({
  settingReducer: state.settingReducer,
});
const mapDispatchToProps = dispatch => {
  return {
    //settingAddUser:(data)=>dispatch(actionCreators.settingAddUser(data)),
    getUserById: (id) => dispatch(actionCreators.getUserById(id)),
    updateUser: (data) => dispatch(actionCreators.updateUser(data))
  }
}
// export default connect(
//   mapStateToProps,
//   mapDispatchToProps
// )(UserProfile);


export default withStyles(styles, { withTheme: true })(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(UserProfile)
);
