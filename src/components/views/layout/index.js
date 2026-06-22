import React, { Component } from 'react';
import { Container } from 'reactstrap';
import Layout from './Layout';
import {BrowserRouter as Router, Route, Switch } from "react-router-dom";
import Notfound from './notFound';
import { connect } from "react-redux";
import UserList from '../settings/UserList';
class Index extends Component {

  loadUserRoutes = () => {
    return (
      <React.Fragment>
        <Router>
          {/* { <Route exact path="/" component={Dashboard} />} */}
          { <Route exact path="/settings/user" component={UserList} />}
        </Router>
        {/* <Route component={Notfound} /> */}
      </React.Fragment>
    )
  }

  //render component
  render() {
    return (
      <div>
        <div className="theme-light">
          <div className="wrapper">
            <main>
              <div>
              
                <Layout/>
                
              </div>
            </main>
          </div>
        </div>
      </div>
    );
  }
}

//load reducers
const mapStateToProps = state => {
  return {
    authReducer: state.authReducer,
    apolloClient: state.apolloClient,
  }
}

//Load actions
const mapDispatchToProps = dispatch => {
  return {
    //getAccess: (client, request) => { dispatch(actions.getAccess(client, request)) },
  }
}
export default connect(mapStateToProps, mapDispatchToProps)((Index)); //export component
