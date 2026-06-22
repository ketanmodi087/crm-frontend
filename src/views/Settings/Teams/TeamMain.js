import React, { Component } from "react";

import SettingSidebar from '../../Layout/SettingSidebarMenu'
import Users from "../Users";
import List from "./List";
import PropTypes from 'prop-types';
import { Tabs, Tab, Card } from '@material-ui/core';

const tabs = [
    {
        id: 1,
        label: 'Users',
        component: <Users />,
        icon: ""
    },
    {
        id: 2,
        label: 'Team',
        component: <List />,
        icon: ""
    },
]

class TeamMain extends Component {
    constructor(props) {
        super(props)
        this.state = {
            activeTab: 1,
        }
    }

    handleClick(item) {
        this.setState(prevState => (
            { [item]: !prevState[item] }
        ))
    }

    handleChange = (event, activeTab) => {
        this.setState((state) => ({ activeTab }));
    };


    render() {
        const { activeTab } = this.state;

        return (
            <React.Fragment>
                <SettingSidebar />
                <div className="lead_content right-16 settings_view">
                    <Card elevation={3} className="h-100">
                        <Tabs
                            indicatorColor="primary"
                            textColor="primary"
                            variant="scrollable"
                            scrollButtons="auto"
                            className="settings_tabs"
                            aria-label="scrollable auto tabs"
                            value={activeTab}
                            onChange={this.handleChange}
                        >
                            {
                                tabs.map(tab => (
                                    <Tab
                                        key={tab.id}
                                        label={tab.label}
                                        value={tab.id}
                                        icon={tab.icon}
                                    />
                                ))
                            }
                        </Tabs>

                        {
                            tabs.map(tab => (
                                activeTab === tab.id
                                    ? <React.Fragment key={tab.id}>{tab.component}</React.Fragment>
                                    : null
                            ))
                        }
                    </Card>
                </div>
            </React.Fragment>
        );
    }
}


TeamMain.propTypes = {
    tabs: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            id: PropTypes.number.isRequired,
            component: PropTypes.object.isRequired,
        }).isRequired)
        .isRequired,
};

export default TeamMain;
