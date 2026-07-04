import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Loder from '../components/Loder'
import Login from './Login'
import {useSelector} from 'react-redux'
const Layout = () => {

  const {user,loading}=useSelector(state=> state.auth)

  if(loading){
    return <Loder/>
  }
  return (
    <div>
      {
        user ? (<div className='min-h-screen bg-gray-50'>
        <Navbar/>
        <Outlet />
      </div>) :
       <Login/>
      }
      
    </div>
  )
}

export default Layout
