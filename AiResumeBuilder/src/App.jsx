
import './App.css'
import {Route,Routes} from 'react-router-dom'
import Home from './pages/Home'
import ResumeBuilder from './pages/ResumeBuilder'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import Preview from './pages/Preview'
import Login from './pages/Login'
import { useDispatch } from 'react-redux'
import { login, setLoding } from './app/features/authSlice'
import { useEffect } from 'react'
import api from './configs/api'
  const App = () => {


    const dispatch =useDispatch()
    const getUserData =async ()=>{
      const token =localStorage.getItem('token')

      try {
        if(token){
          const {data} =await api.get('/api/users/data',{headers:{Authorization:token}})
          if(data.user){
            dispatch(login({token,user:data.user}))
          }
          dispatch(setLoding(false))
        }
        else{
          
          dispatch(setLoding(false))
        }
      } catch (error) {
        dispatch(setLoding(false))
        console.log(error.message);
        
      }
    }
  useEffect(()=>{
getUserData()
  },[])
  return (
    <>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route  path='app' element={<Layout />} >
       <Route index element={<Dashboard />} />
       <Route path='builder/:resumeId' element={<ResumeBuilder />} />
      </Route>
      <Route path='view/:resumeId' element={<Preview />} />
      <Route path='login' element={<Login />} />
    </Routes>
    </>
  )
  }

export default App
