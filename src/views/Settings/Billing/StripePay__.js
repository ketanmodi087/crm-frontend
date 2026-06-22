import React, { Component } from "react";
import SettingSidebar from '../../Layout/SettingSidebarMenu';
import { Box, IconButton, Card, Icon, Tab, Tabs, Typography, Button, Checkbox, Chip, Fab, FormControl, Grid, ListItemText, MenuItem, Select, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableFooter } from "@material-ui/core";
import moment from 'moment';
import PropTypes from 'prop-types';

import { connect } from "react-redux";
import * as actionCreators from "../../../store/actions/index";

import {Elements} from '@stripe/react-stripe-js';
import {loadStripe} from '@stripe/stripe-js';
// import StripeCheckout from 'react-stripe-checkout';

const stripePromise = loadStripe('pk_test_51Ht7JaIeaYndLUGfkvIc8sR8uLoqGf0gSCLGlpRCnnJNfgPboJlEmQGJfsKLD4KzMqPoyTWZ0nWwk5wbylUkQrCU00C4UIwqtM');



class StripePay extends Component {
  constructor(props) {
    super(props)
    this.state = {
      billingPlans: [],
    }
  }

  componentDidMount = () => {
    this.props.getPlanList(this.props.apolloClient.client);
  }
  componentWillReceiveProps(props){
    if(props.settingReducer.billingplans_list && props.settingReducer.billingplans_list.data) {
      let billing_plans = props.settingReducer.billingplans_list.data.data;
      
      this.setState({billingPlans: billing_plans})
    }
  }
  handleSelectPlan = () => {

  }
  // onToken = (token, addresses) => {
  //   // TODO: Send the token information and any other
  //   // relevant information to your payment process
  //   // server, wait for the response, and update the UI
  //   // accordingly. How this is done is up to you. Using
  //   // XHR, fetch, or a GraphQL mutation is typical.
  // };

  render() {
    const { billingPlans } = this.state;

    return (
      <React.Fragment>
        <div className='v_scroll'>
          <Card className="mt-30">
            <Typography variant="h5" color="inherit" className="top_typograpy mb-20">Almost done, {JSON.parse(localStorage.getItem('user_data_session')).name}!</Typography> 
            
            {/* <StripeCheckout
              amount="10"
              billingAddress
              description={this.props.planname}
              // image="../../../../public/assets/images/logo-circle.svg"
              locale="auto"
              name="IDrive CRM"
              stripeKey="pk_test_51Ht7JaIeaYndLUGfkvIc8sR8uLoqGf0gSCLGlpRCnnJNfgPboJlEmQGJfsKLD4KzMqPoyTWZ0nWwk5wbylUkQrCU00C4UIwqtM"
              token={this.onToken}
              zipCode
              color="primary"
              ComponentClass="stripe-crm-custom-form"
              
            >
              <Button className="btn" variant="contained" color="primary">Add Credits</Button>
            </StripeCheckout> */}
            
          </Card> 
        </div>
      </React.Fragment>
    );
  }
}


const mapStateToProps = (state) => ({
  settingReducer: state.settingReducer,
  apolloClient: state.apolloClient,
});
const mapDispatchToProps = (dispatch) => {
  return {
    getPlanList: (client) => dispatch(actionCreators.getPlanList(client)),
  };
};
export default connect(mapStateToProps, mapDispatchToProps)(StripePay);