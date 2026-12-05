
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'
import { AddUserData } from '../Utils/Redux/UserSlice'
import Loading from './Loading'



const ProtectedRoute = () => {
   const dispatch = useDispatch()
   const nav = useNavigate()
  //  const userLoggedIn = false
  const userData = useSelector(store=>store.user)
  
  // useEffect(()=>{
  //   axios.get(import.meta.env.VITE_BACKEND_URL + "/api/auth/me",{withCredentials : true})
  //   .then((res)=>{
  //     dispatch(AddUserData(res.data.data))
  //   }).catch(()=>{
  //     nav("/login")
  //   })

  // },[])

  useEffect(() => {
  axios.get(
    import.meta.env.VITE_BACKEND_URL + "/api/auth/me",
    { withCredentials: true }
  )
  .then((res) => {
    console.log("API SUCCESS:", res.data)
    dispatch(AddUserData(res.data.data))
    console.log("USER DISPATCHED:", res.data.data)
  })
  .catch((err) => {
    console.log("API ERROR:", err)
    nav("/login")
  })
}, [dispatch, nav])
  
  if(!userData){
    return <Loading />
  }

  


  return  <Outlet /> 
}

export default ProtectedRoute