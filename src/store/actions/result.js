import * as actionTypes from './actionTypes';
export const saveResult = (res) =>{
    return{
        type:actionTypes.STORE_RESULT,
        result:res
    }
}
export const storeResult = (res) => {
    console.log("herererererreereer")
    return (dispatch,getState) => {
        setTimeout(() => {
            const oldCounter = getState().ctr.counter;
            console.log("oldCounter value"+oldCounter)
            dispatch(saveResult(res));
        },2000);
    }
    
}
export const deleteResult = (resElId) => {
    console.log("delete result")
    return{
        type:actionTypes.DELETE_RESULT,
        result:resElId
    }
}