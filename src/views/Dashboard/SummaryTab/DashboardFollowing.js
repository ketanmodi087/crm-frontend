import React, { Component } from "react";
import { Grid, Icon, Select, MenuItem, List, Fab, Button, DialogContent, ListItemText, ListItemAvatar, DialogTitle, Avatar, Card, ListItem } from "@material-ui/core";

import { connect } from "react-redux";
import { compose } from 'redux';
import { Link } from "react-router-dom";

class DashboardFollowing extends Component {
  state = {
    tasklist: [{
      name: "test",
    }, {
      name: "Mahi"
    }, {
      name: "Jimi"
    }, {
      name: "Gayatri"
    }]
  };


  render() {
    return (
      <Card elevation={3} className="p-16 mb-10 ml-10 p-16 dashboard_card">
        <Grid container justify="space-between">
          <Grid>
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={"Opportunities"}
              className="drp_main"
              disableUnderline
            >
              <MenuItem value={"Peoples"}>Peoples</MenuItem>
              <MenuItem value={"Companies"}>Companies</MenuItem>
              <MenuItem value={"Opportunities"}>Opportunities</MenuItem>
              <MenuItem value={"Projects"}>Projects</MenuItem>
              <MenuItem value={"Tasks"}>Tasks</MenuItem>
            </Select>
           I'm Following
           </Grid>
          <Link className="viewmore text_link" to="">View</Link>
        </Grid>
        <List>
          {this.state.tasklist.map((fieldData, index) => (
            <ListItem key={index}>
              <ListItemAvatar>
                <Avatar>
                  $
              </Avatar>
              </ListItemAvatar>
              <ListItemText primary={fieldData.name} secondary="CRM | $250K | Qualified" />
            </ListItem>
          ))}
        </List>
      </Card>
    );
  }
}

const mapStateToProps = state => {
  return {
  };
};
const mapDispatchToProps = dispatch => {
  return {

  };
};

export default compose(connect(mapStateToProps, mapDispatchToProps))(DashboardFollowing);