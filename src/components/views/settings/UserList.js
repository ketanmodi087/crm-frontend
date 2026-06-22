import React,{Component} from 'react';
import { withStyles,Button,IconButton,Icon,Fab } from "@material-ui/core";
import EditIcon from '@material-ui/icons/Edit';
import DeleteIcon from '@material-ui/icons/Delete';
import Grid from '@material-ui/core/Grid';
import MemberEditorDialog from "./MemberEditorDialog";
import ConfirmationDialog from './ConfirmationDialog';
import MUIDataTable from "mui-datatables";
import * as actionCreators from '../../../store/actions/index';
import { connect } from "react-redux";

const styles = theme => ({
  root: {
    flexGrow: 1,
  },
  paper: {
    padding: '2px',
    textAlign: 'center',
    color: theme.palette.text.secondary,
  },
});
let checkedData = [];
 const options = {
  filterType: 'checkbox',
  print: false,
  download:false,
  viewColumns: false,
  delete:false,
  filter:false,
  search:false,
  viewColumns:false,
 
  onTableChange: (action, tableState) => {
    console.log(action,"==>+>+++>>",tableState)
    //console.log(tableState.selectedRows)
    if(action=='rowDelete'){
      //this.multipleDelete()
      // if(this.state.deleteUserRowCheckbox!=''){

      //   console.log("in functionhererrerr",this.state.deleteUserRowCheckbox)
      // }
      
    }
    
    if(tableState.selectedRows.data.length>=1){
      checkedData = [];
      
      tableState.selectedRows.data.map((val, index) => {
        //console.log(val.index,"======",index);
        let i = val.index;
       
       console.log(tableState.data[i].data[2])
       if(tableState.data[i].data[2].companyowner!=true){
        checkedData = checkedData.concat(tableState.data[i].data[2].id)
       }
       
       
      })
      //console.log(checkedData)
      //this.setState({deleteUserRowCheckbox:checkedData})
    }
      
  }
};


class UserList extends Component {

  constructor(props){
    super(props);
    this.state = {
      settingUserListArr:[],
      shouldOpenEditorDialog:false,
      selectoptions:[],
      shouldOpenConfirmationDialog:false,
      delete_id:'',
    }
  }

  componentDidMount(){
    let sendData = this.getsetMultipleCompanyId();
    this.props.getSettingUserList(sendData);
  }

  getsetMultipleCompanyId(){
    let setMultipleCompanyId = localStorage.getItem('setMultipleCompanyId');
    let fetch_data='';
    if(setMultipleCompanyId!==null){
      fetch_data = {companyid:setMultipleCompanyId}
    }else{
      fetch_data={companyid:JSON.parse(localStorage.getItem('user_data_session')).companyId}
    }
    return fetch_data;
  }

  componentWillReceiveProps(props){
    //debugger
    if(props.settingReducer.userList.data!==undefined){
      this.setState({
        settingUserListArr:props.settingReducer.userList.data
      })
    }
  }
  fetchSettingUserList(){
    let sendData = this.getsetMultipleCompanyId();
    this.props.getSettingUserList(sendData); 
  }
 
  handleDialogClose = () => {
   // debugger
    this.setState({
      shouldOpenEditorDialog:false,
      shouldOpenConfirmationDialog:false
    })
    setTimeout(
      function() {
        this.fetchSettingUserList();
      }
      .bind(this),
      1000
  );
  }
  rendertableData = () => {
    if(this.state.settingUserListArr.length>=1){
      let renderData = [];
      this.state.settingUserListArr.map((val, index) => {
       //console.log("gfg==>>",val)
        renderData.push([
          val.name,
          val.email,
          val
        ])
      })
      return renderData;
    }
  }


  handleDeleteUser = userid => {
    //debugger
    this.setState({
     delete_id:userid,
     shouldOpenConfirmationDialog: true
    });
  };

  handleConfirmationResponse = () => {
    this.deleteUser();
    this.handleDialogClose();
    this.fetchSettingUserList();
  };

  deleteUser(){
   let send_data =({userid:[this.state.delete_id]})
   this.props.inviteUserDelete(send_data);
  };

  handleEditUser(value){
    this.setState({
      uid:value,
      shouldOpenEditorDialog:true
    })
  }

  multipleDelete = () => {
    if(checkedData.length>=1){
      //console.log("dfsdfsdfsdfs",checkedData)
      let send_data =({userid:checkedData})
      this.props.inviteUserDelete(send_data);
      this.fetchSettingUserList();
    }
    checkedData=[];
    
  }
  
  render(){
    
    let { shouldOpenEditorDialog, shouldOpenConfirmationDialog } = this.state;
    let classes = this.props;
    const columns = ["Name", "Email",
    {
      name: "Action",
      options: {
        filter: false,
        customBodyRender: (value) => {
          //console.log("value===>>",value)
          if(value.companyowner!='true'){
            return (
              <div>
               <IconButton onClick={()=>this.handleEditUser(value.id)} aria-label="delete">
                <EditIcon/>
               </IconButton>
               <IconButton onClick={()=>this.handleDeleteUser(value.id)} aria-label="delete">
                <DeleteIcon/>
               </IconButton>
              </div>
            );
          }
        }
      }
    },
    ];
    // let checkedData = [];
    // const options = {
    //     filterType: 'checkbox',
    //     print: false,
    //     download:false,
    //     viewColumns: false,
    //     filter:false,
    //     search:false,
    //     viewColumns:false,
    //     onTableChange: (action, tableState) => {
    //       console.log(action,"==>+>+++>>",tableState)
    //       console.log(tableState.selectedRows)
    //       if(action=='rowDelete'){
    //         //this.multipleDelete()
    //         if(this.state.deleteUserRowCheckbox!=''){
      
    //           console.log("in functionhererrerr",this.state.deleteUserRowCheckbox)
    //         }
            
    //       }
    //       checkedData = [];
    //       if(tableState.selectedRows.data.length>=1){
            
    //         tableState.selectedRows.data.map((val, index) => {
    //           console.log(val.index,"======",index);
    //           let i = val.index;
             
    //          console.log(tableState.data[i].data[2])
    //          checkedData = checkedData.concat(tableState.data[i].data[2].id)
             
    //         })
    //         console.log(checkedData)
    //         this.setState({deleteUserRowCheckbox:checkedData})
    //       }
            
    //     }
    //   };
    return (
      <div className={classes.root}>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <Button
              className="mb-16"
              variant="contained"
              color="primary"
              onClick={() => this.setState({ uid:0,shouldOpenEditorDialog: true })}
            >
              Invite New User
            </Button>
            <Button style={{float:'right'}}
              className="mb-16"
              variant="contained"
              color="default"
              onClick={this.multipleDelete}
            >
              Delete
            </Button>
            
            <MUIDataTable
              title={"User List"}
              data={this.rendertableData()}
              columns={columns}
              options={options}
             // options={this.renderOptions()}
              
            />
          </Grid>
          <Grid item xs={6}>
            {shouldOpenEditorDialog && (
            <MemberEditorDialog
              handleClose={this.handleDialogClose}
              open={shouldOpenEditorDialog}
              uid={this.state.uid}
              fetchUserList={this.fetchSettingUserList}
            />
          )}
          {shouldOpenConfirmationDialog && (
            <ConfirmationDialog
            open={shouldOpenConfirmationDialog}
            onConfirmDialogClose={this.handleDialogClose}
            onYesClick={this.handleConfirmationResponse}
            
            />
          )}
          </Grid>
        </Grid>
      </div>
    );
  }
}

const mapStateToProps = state => ({
  //userData:state.authReducer.userData,
  settingReducer:state.settingReducer
});
const mapDispatchToProps = dispatch => {
  return {
    getSettingUserList:(sendData)=>dispatch(actionCreators.getSettingUserList(sendData)),
    inviteUserDelete:(delete_data) => dispatch(actionCreators.inviteUserDelete(delete_data))
  }
}

export default withStyles(styles, { withTheme: true })(
  connect(
    mapStateToProps,
    mapDispatchToProps
  )(UserList)
);