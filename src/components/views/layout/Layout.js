import React, { Component } from 'react';
import { withRouter } from 'react-router-dom';
import Sidebar from './sidebar';
// Main layout of app system. contail sidebar and topbar
class Layout extends Component {

  render() {
    return (
      <div className='layout'>
        <Sidebar />
      </div>
    );
  }
}

export default withRouter(Layout); //export comnponent
