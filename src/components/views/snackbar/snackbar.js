import React, {Component} from 'react';
export default class SnackBar extends Component{
    constructor(props){
        super(props);
    }
    ShowComponent = () => {
        console.log("from show component")
    }
    render (){
        return(
            <div>
                {this.ShowComponent()}
            </div>
            
        );
    };
}