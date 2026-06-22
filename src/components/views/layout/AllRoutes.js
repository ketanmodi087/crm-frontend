import React, { Component } from 'react';
import {Router, Route, Switch } from "react-router-dom";
import UserList from '../settings/UserList';
import ControlledTreeView from './ControlledTreeView'
import DashboardInfo from '../dashboard/InfoPage';
import UserProfile from '../settings/user/UserProfile';
import LogOut from '../sessions/LogOut';
import TestPage from './Test';
const loadUserRoutes = () => {
  return (
    <React.Fragment>
      <Switch>
        {/* { <Route exact path="/" component={Dashboard} />} */}
        <Route exact path="/settings/user" component={UserList} />
        <Route exact path="/dashboard/info" component={DashboardInfo} />
        <Route path = '/test' component = {ControlledTreeView} />
        <Route path = '/user-profile' component = {UserProfile} />
        <Route path = '/logout' component = {LogOut} />
        <Route path = '/testT' component={TestPage} />
        {/* /http://192.168.1.228:1234/ */}
      </Switch>
      {/* <Route component={Notfound} /> */}
    </React.Fragment>
  )
};

export default loadUserRoutes;
