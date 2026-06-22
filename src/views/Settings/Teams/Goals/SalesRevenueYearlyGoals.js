import React, { Component } from "react";
import SettingSidebar from '../../../Layout/SettingSidebarMenu';
import { Box, IconButton, Card, Icon, Tab, Tabs, Typography, Button, Checkbox, Chip, Fab, FormControl, Grid, ListItemText, MenuItem, Select, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableFooter } from "@material-ui/core";
import moment from 'moment';
import PropTypes from 'prop-types';
import SalesRevenueGoalsDialog from "./SalesRevenueGoalsDialog"


function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <Typography
      component="div"
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      <Box p={2}>{children}</Box>
    </Typography>
  );
}
const names = [
  'All activity',
  'Email',
  'Meeting',
  'Phone call'

];
TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.any.isRequired,
  value: PropTypes.any.isRequired,
};

function a11yProps(index) {
  return {
    id: `tab-${index}`,
    'aria-controls': `tabpanel-${index}`,
  };
}
function a11in1yProps(index) {
  return {
    id: `tabinside1-${index}`,
    'aria-controls': `tabpanelin1-${index}`,
  };
}
function a11in2yProps(index) {
  return {
    id: `tabinside2-${index}`,
    'aria-controls': `tabpanelin2-${index}`,
  };
}
function a11in3yProps(index) {
  return {
    id: `tabinside2-${index}`,
    'aria-controls': `tabpanelin2-${index}`,
  };
}
function a11in4yProps(index) {
  return {
    id: `tabinside2-${index}`,
    'aria-controls': `tabpanelin2-${index}`,
  };
}

class SettingsGoal extends Component {
  constructor(props) {
    super(props)
    this.state = {
      userlist: 10,
      addPipeline: 1,
      shouldOpenSaleRevenueGoalsDialog: false,
      FullGoalDialog: false,
      minimizeGoalDialog: false,
      value: 0,
      valueone: 0,
      valuetwo: 0,
      valuethree: 0,
      valuefour: 0,
      personName: ['All activity'],
      date: moment(),
      weeklist: [],
      monthList: [],
      quaterList: [],
      yearList: []
    }
  }

  componentDidMount = () => {
    let date = moment().subtract(52, "weeks");
    var j = 0;
    date = moment().subtract(5, "years");
    let yearList = [];

    for (j = 0; j < 10; j++) {
      yearList.push({ start: moment(date).add(j, "years"), end: moment(date).add(j + 1, "years") })
    }
    this.setState({ yearList })
  }
  
  nextYear = () => {
    let date = moment(this.state.date).add("1", "year")
    this.setState({ date })
  }
  prevYear = () => {
    let date = moment(this.state.date).subtract("1", "year")
    this.setState({ date })
  }
  

  

  handleDateChange = () => event => {
    this.setState({ date: moment(event.target.value, "DD-MM-YYYY") })
  }
  handleChange = event => {
    event.persist();
    if (event.target.type === 'checkbox') {
      this.setState({ [event.target.name]: event.target.checked });
    }
    else {
      this.setState({ [event.target.name]: event.target.value });
    }
  };
  
  yearFilterList = () => {
    return (
      <div color="primary" fontSizeSmall >
        <Icon className="text-middle" onClick={this.prevYear} color="primary" fontSizeSmall>keyboard_arrow_left</Icon>
        <Select displayEmpty
          value={this.state.date.format("DD-MM-YYYY")}
          onChange={this.handleDateChange()}
          MenuProps={{ className: 'choose_field_menu' }}
          className="text-middle"
        >
          {this.state.yearList.map(val => {
            return <MenuItem value={val.start.format("DD-MM-YYYY")} className="select-menu-item">{val.start.format("YYYY")}</MenuItem>
          })}
        </Select>
        <Icon className="text-middle" onClick={this.nextYear} color="primary" fontSizeSmall >keyboard_arrow_right</Icon>
      </div>
    )
  }
  

  render() {
    const { userlist, addPipeline, shouldOpenSaleRevenueGoalsDialog, minimizeGoalDialog, FullGoalDialog, value, valueone, valuetwo, valuethree, valuefour } = this.state;
    return (
      <React.Fragment>
        <Grid container justify="space-between" className="bg-default">
          <Grid item>
            <Grid container alignItems="center">
              <Grid item>
                <Button variant="contained" color="primary" onClick={() => this.setState({ shouldOpenSaleRevenueGoalsDialog: true })} size="small" >Add user</Button>
              </Grid>
              <Grid item className="ml-30">
                <Select displayEmpty
                  name="userlist"
                  value={userlist}
                  onChange={this.handleChange}
                  className="w-100x"
                  MenuProps={{ className: 'choose_field_menu' }}
                >
                  <MenuItem value={10} className="select-menu-item">All user</MenuItem>
                  <MenuItem value={20} className="select-menu-item">abc</MenuItem>
                  <MenuItem value={30} className="select-menu-item">def</MenuItem>
                </Select>
              </Grid>
            </Grid>
          </Grid>
          <Grid item>
            <Grid container alignItems="center">
              <Grid item><lable className="text-lable font-size-14">THIS YEAR</lable></Grid>
              <Grid item className="ml-16">{this.yearFilterList()}</Grid>
            </Grid>
          </Grid>
        </Grid>
        <TableContainer className="simple_table h-vh-auto">
          <Table>
            <TableHead>
              <TableRow>
                <TableCell width="15%">Name</TableCell>
                <TableCell width="15%">Team</TableCell>
                <TableCell width="15%">Pipeline</TableCell>
                <TableCell align="right" width="15%">{moment(this.state.date).subtract("1", "year").format("YYYY")}</TableCell>
                <TableCell className="text-primary" align="right" width="15%">{this.state.date.format("YYYY")}</TableCell>
                <TableCell align="right" width="15%">{moment(this.state.date).add("1", "year").format("YYYY")}</TableCell>
                <TableCell align="center" width="10%">ACTION</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>
                  <Grid container spacing={1}>
                    <Grid item>
                      <Fab className="bg-dark small-size overflow-hidden" size="small">
                        <h5 className="text-primary m-0 font-weight-normal">JS</h5>
                      </Fab>
                    </Grid>
                    <Grid item>
                      <h6>Justin</h6>
                      <p>Justin@gmail.com</p>
                    </Grid>
                  </Grid>
                </TableCell>
                <TableCell>Spartan</TableCell>
                <TableCell>
                  Marketing
                  <FormControl className="w-100 input_bx">
                    <Select
                      name="addPipeline"
                      value={addPipeline}
                      onChange={this.handleChange}
                      MenuProps={{ className: 'choose_field_menu' }}
                    >
                      <MenuItem value={1} className="select-menu-item">Add Pipeline</MenuItem>
                      <MenuItem value={2} className="select-menu-item">Business Development</MenuItem>
                      <MenuItem value={3} className="select-menu-item">Sales</MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>
                <TableCell align="right"><div className="amount_button">$4562 <IconButton size="small"><Icon>edit</Icon></IconButton></div></TableCell>
                <TableCell align="right"><div className="amount_button">$4562 <IconButton size="small"><Icon>edit</Icon></IconButton></div></TableCell>
                <TableCell align="right"><div className="amount_button">$4562 <IconButton size="small"><Icon>edit</Icon></IconButton></div></TableCell>
                <TableCell align="center"><IconButton size="small"><Icon>delete</Icon></IconButton></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
        <TableContainer className="simple_table">
          <Table>
            <TableFooter>
              <TableRow>
                <TableCell width="15%">GOAL TOTAL</TableCell>
                <TableCell width="15%"></TableCell>
                <TableCell width="15%">Marketing</TableCell>
                <TableCell align="right" width="15%">$4562</TableCell>
                <TableCell align="right" width="15%">$4562</TableCell>
                <TableCell align="right" width="15%">$4562</TableCell>
                <TableCell width="10%"></TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </TableContainer>

        {shouldOpenSaleRevenueGoalsDialog && (
          <SalesRevenueGoalsDialog
            handleClose={this.handleGoalDialogClose}
            open={shouldOpenSaleRevenueGoalsDialog}
            handleMinimize={this.handleGoalDialogMinimize}
            handleFull={this.handleGoalDialogFull}
            minimizeScreen={minimizeGoalDialog}
            fullScreen={FullGoalDialog}
            data={this}
          />
        )}
      </React.Fragment>
    );
  }
}

export default SettingsGoal;