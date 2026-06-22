const initialState={
    user_result:[]
}
const reducer = (state=initialState,action) => {
    if(action.type==='ADDUSER'){
        console.log("[AddUSER]:")
        return{
            ...state,
            user_result:action.userlist.concat({id:new Date(),name:action.userlist.name,email:action.user_result.email})

        }
    }

}
export default reducer;