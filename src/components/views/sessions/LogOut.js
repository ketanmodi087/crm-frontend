import React, { Component } from "react";
class LogOut extends Component {
  
  componentWillMount(){
    // localStorage.removeItem('user_data_session')
    // localStorage.removeItem('selected_contact_filter_id')
    // localStorage.removeItem('selected_lead_filter_id')
    // localStorage.removeItem('selected_company_filter_id')
    // localStorage.removeItem('selected_opportunity_filter_id')
    // localStorage.removeItem('selected_pipeline_id')
    localStorage.clear();
    window.location.href='/sign-in'
  }
  render(){
    return(
      <div></div>
    )
  }
}
export default LogOut