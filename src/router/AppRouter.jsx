import React from 'react'
import { Route, Routes } from 'react-router-dom'

import Home from '../pages/Home'
import About from '../pages/About'
import Drink from '../pages/Drink'

import Contact from '../pages/Contact'
import Login from '../log/Login'
import Main from '../Layout/Main'
import ErrorPage from '../pages/ErrorPage'


const AppRouter = () => {
  return (
    <>
      
      <Routes>
        <Route element={<Main/>}>
         
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />}/>
        <Route path='/drink' element={<Drink />}/>
        <Route path='/contact' element={<Contact />}/>
          <Route path='/login' element={<Login />}/>
        </Route>
        <Route path='*' element={<ErrorPage />}/>
        
      </Routes>
      
    </>
  )
}

export default AppRouter
