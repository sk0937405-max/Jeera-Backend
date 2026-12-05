import { createSlice } from "@reduxjs/toolkit"



const UserSlice = createSlice({
  name : "User",
  initialState : null,
  reducers : {
    AddUserData : (state , action)=>{
      return action.payload
  }
   
  }

})

export default UserSlice.reducer
export const{AddUserData} = UserSlice.actions