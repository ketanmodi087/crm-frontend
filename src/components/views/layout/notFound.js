import React, { Component } from 'react';
import { connect } from "react-redux";
import { compose } from 'redux';
import ClientMenuList from '../../../Common/SuperAdminMenu';

class Notfound extends Component {

    componentWillMount() {
        let pathname = this.props.location.pathname;
        let checkClientPath = false;
        let clientAccPath = "/";

        ClientMenuList.map((val, index) => {

            if(pathname == '/client/sign_up'){
                return checkClientPath = true;
            }

            var toVal = val.to;
            if (toVal === pathname && (this.props.authReducer.userData.accesspages[val.key] && this.props.authReducer.userData.accesspages[val.key].status)) {
                return checkClientPath = true;
            }

            if (val.child && !checkClientPath) {
                val.child.map((res) => {
                    var childToVal = res.to;
                    if (childToVal == pathname && (this.props.authReducer.userData.accesspages[res.key] && this.props.authReducer.userData.accesspages[res.key].status)) {
                        return checkClientPath = true;
                    }
                })
            }
        })

        if (!checkClientPath) {
            this.props.history.push(clientAccPath);
        }
    }
    render() {
        return (<div></div>);
    }

}

const mapStateToProps = (state) => {
    return {
        authReducer: state.authReducer,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
    };
};

export default compose(connect(mapStateToProps, mapDispatchToProps))(Notfound);
