import React from 'react'
import Landing from './Pages/Landing'
import {Route , Routes} from "react-router-dom"
import Login from './Pages/Login'
import {Toaster} from "react-hot-toast"
import ProtectedRoute from './Components/ProtectedRoute'
import Dashboard from './pages/Dashboard'

const App = () => {
  return (
    <div className=''>
      <Toaster />
      <div>
        <Routes>
          <Route  path='/' element={<Landing />}/>
          <Route path='/login' element = {<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path='/dashboard' element={<Dashboard />} />
          </Route>
        </Routes>
      </div>
    </div>
  )
}

export default App