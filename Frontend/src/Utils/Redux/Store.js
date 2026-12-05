import UserSlice from "./UserSlice"

import { configureStore  } from "@reduxjs/toolkit"


const Store = configureStore({
  reducer :{
    user : UserSlice

  }
})

export default Store