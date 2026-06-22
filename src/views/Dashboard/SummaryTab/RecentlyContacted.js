import React, { Component } from "react";
import { Grid, Icon, Select, MenuItem, List, Fab, Button, DialogContent, ListItemText, ListItemAvatar, DialogTitle, Avatar, Card, ListItem, Link } from "@material-ui/core";

import { connect } from "react-redux";
import { compose } from 'redux';
import ImageIcon from '@material-ui/icons/Image';


class RecentlyContacted extends Component {
  state = {
    tasklist: [{
      name: "test"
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
      <Card elevation={3} className="p-16 dashboard_card mb-10 ">
        <Grid container justify="space-between">
          <Grid>
            Recently Contacted
            <Select
              labelId="demo-simple-select-label"
              id="demo-simple-select"
              value={"Peoples"}
              disableUnderline
              className="drp_main"
            >
              <MenuItem value={"Peoples"}>Peoples</MenuItem>
              <MenuItem value={"Companies"}>Companies</MenuItem>
            </Select>
             
          </Grid>
          <Link className="viewmore text_link" to="">View</Link>
        </Grid>
        <List>
          {this.state.tasklist.map((fieldData, index) => (
            <ListItem key={index}>
              <ListItemAvatar>
                <Avatar>
                  <ImageIcon />
                </Avatar>
              </ListItemAvatar>
              <ListItemText primary={fieldData.name} />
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

export default compose(connect(mapStateToProps, mapDispatchToProps))(RecentlyContacted);