import React, { Component } from "react";
import {
 TextField, Button, Menu, Icon
} from "@material-ui/core";
import "date-fns";
import { connect } from "react-redux";
import * as actionCreators from '../../../store/actions/index';

import Autocomplete from '@material-ui/lab/Autocomplete';
import FontAwesome from "react-fontawesome";

class SearchDropdown extends Component {
  constructor(props) {

    super(props);
    this.state = {
      // currencyList: [],
      // defaultCurrencyObj: {},
      anchorEl: null,
      dropdown_data : [],
      defaultObj: {},
    };
  }

  componentDidMount() {
    let dropdownType = this.props.dropdownType;
    let dropdown_data = this.props.dropdownData;
    let default_selected = dropdown_data[this.props.defaultValue];
    let conditionIndex = this.props.conditionIndex;
    this.setState({ dropdownType: dropdownType, dropdown_data: dropdown_data, defaultObj: default_selected, conditionIndex: conditionIndex });
  }

  componentWillReceiveProps(props) {

    let dropdownType = this.props.dropdownType;
    let dropdown_data = props.dropdownData;
    let default_selected = dropdown_data[props.defaultValue];

    this.setState({ dropdownType: dropdownType, dropdown_data: dropdown_data, defaultObj: default_selected });
    // if (props.settingReducer.currencyList.data != null) {
    //   var dataList = props.settingReducer.currencyList.data
    //   this.setState({ dropdown_data: dataList, defaultObj: dataList[0] });
    // }
  }

  
  handleSelectFieldChange = (event, values) => {
    if (values) {
      this.setState({ defaultObj: values });
      this.props.data.selectConditionField(values, this.state.conditionIndex);
    }
    this.setState({ anchorEl: null });
  }
  handleClose = () => {
    this.setState({
      anchorEl: null
    })
  };

  
  handleClickType = event => {
    this.setState({
      anchorEl: event.currentTarget
    })
    setTimeout(function () {
      document.getElementById("size-small-standard-type").focus();
    }, 200);
  };
  // toCamelCase = (s) => {
  //     return s.replace(/([-_][a-z])/ig, ($1) => {
  //       return $1.toUpperCase()
  //         .replace('-', '')
  //         .replace('_', '');
  //     });
  //   };
  render() {
    
    const { anchorEl, dropdownType } = this.state;
    return (
      <>
        {
          (dropdownType == 'conditionfields') 
          ? 
            <div>
              {this.state.defaultObj &&
              <Button aria-controls="simple-menu" className="workflow-condition-customfield-search" aria-haspopup="true" onClick={this.handleClickType}>
                  <span className="workflow-condition-customfield-selected">{this.state.defaultObj.fieldlabel}</span>{this.state.defaultObj.fieldlabel && <Icon className="workflow-list-icon">arrow_drop_down</Icon>}
                </Button>
              }
              <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={this.handleClose}
              >
                <Autocomplete
                  id="size-small-standard-type"
                  onChange={this.handleSelectFieldChange}
                  options={this.state.dropdown_data}
                  getOptionLabel={option => option.fieldlabel}
                  renderOption={(option) => (
                    <React.Fragment>
                    {option.fieldlabel}
                    </React.Fragment>
                  )}
                  defaultValue={this.state.dropdown_data[this.props.defaultValue]}
                  closeIcon={<span></span>}
                  className="workflow-condition-dropdown-autocomplete"
                  onClose={this.handleDropdownClose}
                  renderInput={params => (
                    <TextField
                      {...params}
                      variant="standard"
                      fullWidth
                      placeholder="Search"
                    />
                  )}
                />
              </Menu>
            </div>
          :
            <div>
              {this.state.defaultObj &&
              <Button aria-controls="simple-menu" className="workflow-condition-customfield-search" aria-haspopup="true" onClick={this.handleClickType}>
                  <span className="workflow-condition-customfield-selected">{this.state.defaultObj.fieldlabel}</span>{this.state.defaultObj.fieldlabel && <Icon className="workflow-list-icon">arrow_drop_down</Icon>}
                </Button>
              }
              <Menu
                id="simple-menu"
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
                onClose={this.handleClose}
              >
                <Autocomplete
                  id="size-small-standard-type"
                  onChange={this.handleSelectFieldChange}
                  options={this.state.dropdown_data}
                  getOptionLabel={option => option.fieldlabel}
                  renderOption={(option) => (
                    <React.Fragment>
                    {option.fieldlabel}
                    </React.Fragment>
                  )}
                  defaultValue={this.state.dropdown_data[this.props.defaultValue]}
                  closeIcon={<span></span>}
                  className="workflow-condition-dropdown-autocomplete"
                  onClose={this.handleDropdownClose}
                  renderInput={params => (
                    <TextField
                      {...params}
                      variant="standard"
                      fullWidth
                      placeholder="Search"
                    />
                  )}
                />
              </Menu>
            </div>
          }
       </> 
    );
  }
}

const mapStateToProps = state => ({
  settingReducer: state.settingReducer,
  apolloClient: state.apolloClient
});


const mapDispatchToProps = dispatch => {
  return {
    // loadCurrencyList: (client) => dispatch(actionCreators.loadCurrencyList(client)),
  }
}

export default (connect(mapStateToProps, mapDispatchToProps)(SearchDropdown));
