import React, { Component } from 'react';
import { BrowserRouter as Router, Route, Link, Redirect } from 'react-router-dom';
import InfoPage from './InfoPage';
import UserDetailFixed from '../settings/user/UserDetailFixed';
class DashboardIndex extends Component {
    constructor(props){
        super(props);
        this.state={
            openFixedUserDetail:true
        }
    }
    componentWillMount(){
        console.log("hererereerer")
    }
    renderRoutes = () => {
        return(
        <div className='container'>
        <Route path="/dashboard/infoo" component={ InfoPage } />
        {/* <Route component={Notfound} /> */}

    </div>
    );
    }
    render () {
        return (
           this.renderRoutes()
            
        );

    }
} 
export default DashboardIndex;