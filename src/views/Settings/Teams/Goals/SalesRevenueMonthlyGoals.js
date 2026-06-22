import React, { Component } from "react";
import SettingSidebar from '../../../Layout/SettingSidebarMenu';
import { Box, IconButton, Card, Icon, Tab, Tabs, Typography, Button, Checkbox, Chip, Fab, FormControl, Grid, ListItemText, MenuItem, Select, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableFooter } from "@material-ui/core";
import moment from 'moment';
import PropTypes from 'prop-types';
import SalesRevenueGoalsDialog from "./SalesRevenueGoalsDialog"


import { Link } from "react-router-dom";
import { connect } from "react-redux";
import * as actionCreators from '../../../../store/actions/index';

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
      selectedUserList:"all-users",
      userlist: this.props.data.state.usersListArray,
      
      shouldOpenSaleRevenueGoalsDialog: false,
      FullGoalDialog: false,
      minimizeGoalDialog: false,
      value: 0,
      valueone: 0,
      valuetwo: 0,
      valuethree: 0,
      valuefour: 0,
      personName: ['All activity'],
      monthList: [],
      
      pipelineList:[],
      goalList:[],
      selectedPipeline: 1,
      usersListArray:[],
      teamList:[],
      date: moment(),
      peviousdate : moment().subtract("1", "month"),
      nextdate : moment().add("1", "months"),
      datetype:1,
      goaltype:this.props.goaltype,
    }
  }

  componentDidMount = () => {
    var j = 0;
    let date = moment().subtract(12, "months");
    let monthList = [];

    for (j = 0; j < 24; j++) {
      monthList.push({ start: moment(date).add(j, "months"), end: moment(date).add(j + 1, "months") })
    }
    
    this.setState({ monthList })

    this.props.getPipelines(this.props.apolloClient.client);
    let goalParams = {datetype: parseInt(this.state.datetype), goaltype: parseInt(this.state.goaltype)};
    this.props.getGoalList(this.props.apolloClient.client, goalParams);    
  }
  componentWillReceiveProps(props){
    if(props.settingReducer.goallist && props.settingReducer.goallist.data){
      let goallist = props.settingReducer.goallist.data;
      this.setState({goalList: goallist})
    }
    if(props.settingReducer.pipelineListArray && props.settingReducer.pipelineListArray.data){
      this.setState({pipelineList: props.settingReducer.pipelineListArray.data})
    }
    if (props.settingReducer.usersListArray.data && this.state.usersListArray.length == 0) {
      const usersListArray = props.settingReducer.usersListArray.data;
      this.setState({ usersListArray: usersListArray })
    }
    if(props.goaltype){
      this.setState({goaltype:props.goaltype})
    }
    if(props.data.state.teamList){
      this.setState({teamList:props.data.state.teamList})
    }
  }

  handleGoalDialogClose = () => {
    this.setState({ shouldOpenSaleRevenueGoalsDialog: false, FullGoalDialog: false, minimizeGoalDialog: false });
  };
  handleGoalDialogMinimize = () => {
    this.setState(oldStateminimizeGoalDialog => ({ minimizeGoalDialog: !oldStateminimizeGoalDialog.minimizeGoalDialog }));
    this.setState({ FullGoalDialog: false })
  };
  handleGoalDialogFull = () => {
    this.setState(oldStateFullGoalDialog => ({ FullGoalDialog: !oldStateFullGoalDialog.FullGoalDialog }));
    this.setState({ minimizeGoalDialog: false })
  };
  
  nextMonth = () => {
    let date = moment(this.state.date).add("1", "month")

    if(date < this.state.monthList[this.state.monthList.length - 1].start){
      // console.log(date, ' datedatedate');
      this.setState({ date })
    }
    else{
      // console.log('dskjfh sdkjfkjs df');
    }
  }
  prevMonth = () => {
    
    let date = moment(this.state.date).subtract("1", "month")
    if(date > this.state.monthList[0].start){
      this.setState({ date })
    }
    // console.log(this.state.monthList[0].start,'this.state.monthList[0].start');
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
  
  
  monthFilterList = () => {
    return (<div color="primary" fontSizeSmall >
      <Icon className="text-middle" onClick={this.prevMonth} color="primary" fontSizeSmall>keyboard_arrow_left</Icon>

      <Select displayEmpty
        value={this.state.date.format("DD-MM-YYYY")}
        onChange={this.handleDateChange()}
        MenuProps={{ className: 'choose_field_menu' }}
        className="text-middle"
      >
        {this.state.monthList.map(val => {
          return <MenuItem value={val.start.format("DD-MM-YYYY")} className="select-menu-item">{val.start.format("MMMM YYYY")}</MenuItem>
        })}
      </Select>
      <Icon className="text-middle" onClick={this.nextMonth} color="primary" fontSizeSmall >keyboard_arrow_right</Icon>
    </div>)
  }
  

  render() {
    const { pipelineList, goalList, selectedUserList, usersListArray, selectedPipeline, shouldOpenSaleRevenueGoalsDialog, minimizeGoalDialog, FullGoalDialog, value, valueone, valuetwo, valuethree, valuefour } = this.state;
    console.log(usersListArray,'usersListArray');
    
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
                  name="selectedUserList"
                  value={selectedUserList}
                  onChange={this.handleChange}
                  className="w-100x"
                  MenuProps={{ className: 'choose_field_menu' }}
                >
                  <MenuItem value={"all-users"} className="select-menu-item">All user({usersListArray.length})</MenuItem>
                </Select>
              </Grid>
            </Grid>
          </Grid>
          <Grid item>
            <Grid container alignItems="center">
              <Grid item><lable className="text-lable font-size-14">THIS MONTH</lable></Grid>
              <Grid item className="ml-16">{this.monthFilterList()}</Grid>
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
                <TableCell align="right" width="15%">{moment(this.state.date).subtract("1", "month").format("MMM YYYY")}</TableCell>
                <TableCell className="text-primary" align="right" width="15%">{this.state.date.format("MMM YYYY")}</TableCell>
                <TableCell align="right" width="15%">{moment(this.state.date).add("1", "months").format("MMM YYYY")}</TableCell>
                <TableCell align="center" width="10%">ACTION</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(goalList && goalList.length > 0) ?
                goalList.map((goaldata)=>(
                  <TableRow>
                    <TableCell>
                      <Grid container spacing={1}>
                        <Grid item>
                          <Fab className="bg-dark small-size overflow-hidden" size="small">
                            <h5 className="text-primary m-0 font-weight-normal">JS</h5>
                          </Fab>
                        </Grid>
                        <Grid item>
                          <h6>{goaldata.user.name}</h6>
                          <p>{goaldata.user.email}</p>
                        </Grid>
                      </Grid>
                    </TableCell>
                    <TableCell>
                      {(goaldata.user.teamlist && goaldata.user.teamlist.length > 0) && goaldata.user.teamlist.map((team, key)=>(
                          <>{((goaldata.user.teamlist.length -1) <= key ) ? team.team.teamname : team.team.teamname+", "}</>
                      ))}
                    </TableCell>
                    <TableCell>
                      Marketing
                      <FormControl className="w-100 input_bx">
                        <Select
                          name="selectedPipeline"
                          value={selectedPipeline}
                          onChange={this.handlePipelineChange}
                          MenuProps={{ className: 'choose_field_menu' }}
                        >
                          <MenuItem value={1} className="select-menu-item">Add Pipeline</MenuItem>
                          {pipelineList && pipelineList.map((pipeline)=>(
                              <MenuItem value={pipeline.id}>{pipeline.name}</MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </TableCell>
                    <TableCell align="right"><div className="amount_button">$0 <IconButton size="small"><Icon>edit</Icon></IconButton></div></TableCell>
                    <TableCell align="right"><div className="amount_button">$0 <IconButton size="small"><Icon>edit</Icon></IconButton></div></TableCell>
                    <TableCell align="right"><div className="amount_button">$0 <IconButton size="small"><Icon>edit</Icon></IconButton></div></TableCell>
                    <TableCell align="center"><IconButton size="small"><Icon>delete</Icon></IconButton></TableCell>
                  </TableRow>
                ))
              :
                <Typography className="text-center p-20"> No Goals Added Yet. </Typography>
              }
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
                <TableCell align="right" width="15%">$0</TableCell>
                <TableCell align="right" width="15%">$0</TableCell>
                <TableCell align="right" width="15%">$0</TableCell>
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

const mapStateToProps = state => ({
  settingReducer: state.settingReducer,
  apolloClient: state.apolloClient,
  notification: state.notification,    
});

const mapDispatchToProps = dispatch => {
  return {
    getPipelines: (client) => dispatch(actionCreators.getPipelines(client)),
    getUserList: (client) => dispatch(actionCreators.getUserList(client)),
    getGoalList: (client, request) => dispatch(actionCreators.getGoalList(client, request)),
  }
}

export default connect(mapStateToProps,mapDispatchToProps)(SettingsGoal);