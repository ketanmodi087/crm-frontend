import React, { Component } from "react";
import {
  Dialog,
  Button,
  Grid,
  FormControlLabel,
  Checkbox,
} from "@material-ui/core";
import { ValidatorForm, TextValidator } from "react-material-ui-form-validator";
import IntegrationSelect from '../Select';
import { connect } from "react-redux";
import * as actionCreators from '../../../../store/actions/index';
import FormData from 'form-data';

class UserDetailFixed extends Component {
  constructor(props){
    super(props);
  //   this.state = {
  //     selectedFile: null
  //   };
    }
  state = {
      fileName:''
  };
  

  handleChange = (event, source) => {
    event.persist();
    this.setState({
      [event.target.name]: event.target.value
    });
  };
 
  handleFormSubmit = () => {
    //this.props.handleClose();
    console.log("hererererereer",this.state)
    let sessionData = JSON.parse(localStorage.getItem('user_data_session'))
    var data = new FormData() 
    console.log("senddd",this.state.selectedFile)
    data.append('file', this.state.selectedFile);
    data.append('companyid', sessionData.companyId);
    data.append('companyname', this.state.name);
    data.append('phoneno', this.state.phoneno);
    data.append('strength', this.state.select_team_size.value);
    data.append('businesstype',this.state.select_business_type.value);

    // console.log("herer data===>>>",data)
   
    // let sendData = {
    //   companyid:sessionData.companyId,
    //   companyname:this.state.name,
    //   phoneno:this.state.phoneno,
    //   strength:this.state.select_team_size.value,
    //   businesstype:this.state.select_business_type.value,
    //   fileContent:data

    // }

    // console.log("sendData",sendData)
    this.props.updateCompanyInfo(data);
   // UpdateInfo/CompanyInfo
      this.props.handleClose()
  };

  onFileChangeHandler = (event) => {
    event.persist();
    console.log("hereer",event.target.files[0])
    this.setState({
      selectedFile: event.target.files[0],
      loaded: 0,
      fileName:event.target.files[0].name
    })
  }

  componentWillMount() {
    
    this.props.getBussinessType();
    this.props.GetCompanyStrength();
    let sessionData = JSON.parse(localStorage.getItem("user_data_session"));
    this.props.companyListById(({companyid:sessionData.companyId}))
  }
  componentWillReceiveProps(props){
    console.log("===",props.settingReducer)
    let businessType='';
    let newArr = [];
    let strengthArr = [];
    if(props.settingReducer.bussinessType.data!==undefined ){
        props.settingReducer.bussinessType.data.map((val, index) => {
          newArr.push({
            value: val.id,
            label: val.type_name
          })
        })
        this.setState({businessTypeData:newArr})
    }

    if(props.settingReducer.compStrength.data!==undefined ){
      props.settingReducer.compStrength.data.map((val, index) => {
        strengthArr.push({
          value: val.id,
          label: val.strength
        })
      })
      this.setState({strengthData:strengthArr})
    }

    if(props.settingReducer.compList.data!==undefined ){
     
      this.setState({
        name:props.settingReducer.compList.data.displayname,
        welName:props.settingReducer.compList.data.name
      })
    }


  
    
  }
  

  render() {
    let {
      name,
      phoneno
    } = this.state;
    let { open, handleClose } = this.props;
    return (
      <Dialog  open={open}>
        <div className="p-24">
    <h4 className="mb-20">Welcome {this.state.welName}</h4>
          <p>You are almost there!just one more thing needed to complete your profile.</p>
          <Grid item sm={12} xs={12} container spacing={2}>
            {/* <input type="file" name="file" onChange={this.onFileChangeHandler}/> */}
            <input style={{display:'none'}} type="file" onChange={this.onFileChangeHandler}
                    ref={fileInput => this.fileInput = fileInput}
                />
                <button onClick={()=>this.fileInput.click()}>Upload Image</button>
    <Grid item sm={12} xs={12}><span>{this.state.fileName}</span></Grid>
            </Grid>
            <Grid item sm={12} xs={12}>
          <ValidatorForm ref="form" onSubmit={this.handleFormSubmit}>
            <Grid className="mb-16" container spacing={4}>
           
              <Grid item sm={12} xs={12}>
                <TextValidator
                  className="w-100 mb-16"
                  //label="Name"
                  placeholder="Name"
                  onChange={this.handleChange}
                  type="text"
                  name="name"
                  value={name}
                  validators={["required"]}
                  errorMessages={["this field is required"]}
                  autoComplete='off'
                />
                </Grid>
                <Grid item sm={12} xs={12}>
              <TextValidator
                  className="w-100 mb-16"
                  //label="PhoneNo"
                  placeholder="PhoneNo"
                  onChange={this.handleChange}
                  type="number"
                  name="phoneno"
                  value={phoneno}
                  validators={["required",'minNumber:0']}
                  errorMessages={["this field is required","Only positive numbers"]}
                  autoComplete='off'
                  
                />
                </Grid>
               <Grid item sm={12} xs={12}>
               <IntegrationSelect className="w-100 mb-16" key_s='select_team_size' all_data={this} data={this.state.strengthData} title='select team size' />
               {/* <p className="MuiFormHelperText-root Mui-error">this field is required</p> */}
              </Grid>
              
           <Grid item sm={12} xs={12}>
              <IntegrationSelect className="w-100 mb-16" key_s="select_business_type" all_data={this} data={this.state.businessTypeData} title='select business type' />

              </Grid>
            
            </Grid>
            <Grid>
            </Grid>
            <div className="flex flex-space-between flex-middle">
              <Button variant="contained" color="primary" type="submit">
                Save
              </Button>
            </div>
          </ValidatorForm>
          </Grid>
        </div>
      </Dialog>
    );
  }
}

const mapStateToProps = state => ({
  settingReducer:state.settingReducer,
});
const mapDispatchToProps = dispatch => {
  return {
   // settingAddUser:(data)=>dispatch(actionCreators.settingAddUser(data)),
   // getUserById:(id)=>dispatch(actionCreators.getUserById(id)),
    //saveEditUser:(data) => dispatch(actionCreators.saveEditUser(data))
    updateCompanyInfo:(data) => dispatch(actionCreators.updateCompanyInfo(data)),
    getBussinessType:() => dispatch(actionCreators.getBussinessType()),
    GetCompanyStrength:() => dispatch(actionCreators.GetCompanyStrength()),
    companyListById:(data)=>dispatch(actionCreators.companyListById(data)),
    
  }
}
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(UserDetailFixed);
