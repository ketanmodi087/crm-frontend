import React, { Component } from "react";
import SettingSidebar from '../Layout/SettingSidebarMenu'
import PropTypes from 'prop-types';
import { Tabs, Tab, Box, Card } from '@material-ui/core';
import Team from "./Team";
import TeamAccess from "./TeamAccess";

class TeamDetails extends Component {
    constructor(props) {
        super(props)
        this.state = {
            activeTab:1,
            page: this.props.match.params.name,
            tabs:[
                {
                    id: 1,
                    label: this.props.match.params.name+' Team',
                    component: <Team />,
                    icon: ""
                },
                {
                    id: 2,
                    label: 'Access & Permissions',
                    component: <TeamAccess />,
                    icon: ""
                },
            ]
        }
 
    }
    handleChange = (event, activeTab) => {
        this.setState((state) => ({ activeTab }));
    };

    handleClick(item) {
        this.setState(prevState => (
            { [item]: !prevState[item] }
        ))
    }
   
    render() {
        const {tabs,activeTab} = this.state;
        return (
            <React.Fragment>
                <SettingSidebar />
                <div className="lead_content right-16 settings_view">
                    <Card elevation={3} className="h-100">
                        <Tabs indicatorColor="primary"
                            textColor="primary"
                            variant="scrollable"
                            scrollButtons="auto"
                            className="teamdetail_tabs"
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
                                    ? <div key={tab.id}><Box p={2}>{tab.component}</Box></div>
                                    : null
                            ))
                        }
                    </Card>
                </div>
            </React.Fragment>
        );
    }
}

TeamDetails.propTypes = {
    tabs: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            id: PropTypes.number.isRequired,
            component: PropTypes.object.isRequired,
        }).isRequired)
        .isRequired,
};

export default TeamDetails;