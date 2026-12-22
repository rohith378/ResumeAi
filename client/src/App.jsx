import React, { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Layout from "./pages/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ResumeBuilder from "./pages/ResumeBuilder.jsx";
import Preview from "./pages/Preview.jsx";
import Login from "./pages/Login.jsx";
import { useDispatch } from "react-redux";
import api from "./configs/api.js";
import { login, setLoading } from "./app/features/authSlice.js";
import { clearSession, readToken } from "./app/session.js";
import toast, {Toaster} from 'react-hot-toast'
import ForgotPassword from "./pages/ForgotPassword.jsx";
import ResetPassword from "./pages/ResetPassword.jsx";

const App = () => {

  const dispatch = useDispatch()

  useEffect(() => {
    const token = readToken()
    if (!token) {
      dispatch(setLoading(false))
      return
    }
    const controller = new AbortController()
    api.get('/api/users/data', {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    }).then(({ data }) => {
      if (token === readToken()) dispatch(login({ token, user: data.user }))
    }).catch(error => {
      if (controller.signal.aborted || token !== readToken()) return
      if ([401, 404].includes(error.response?.status)) clearSession()
      else toast.error('Could not restore your session. Please refresh to retry.')
      dispatch(setLoading(false))
    })
    return () => controller.abort()
  }, [dispatch])

  return (
    <>
     <Toaster/>
       <Routes>
          <Route path='/' element={<Home />}/>
          <Route path='/reset-password/:token' element={<ResetPassword />} />
          <Route path='/forgot-password' element={<ForgotPassword />} />
          <Route path ='/Login' element={<Login/>}/>
          <Route path ='app' element={<Layout/>}>
              <Route index element={<Dashboard/>}/>
              <Route path='builder/:resumeId' element={<ResumeBuilder/>}/>
          </Route>

         <Route path='view/:resumeId' element={<Preview/>}/> 
         

       </Routes>
      </>
  );
}

export default App;