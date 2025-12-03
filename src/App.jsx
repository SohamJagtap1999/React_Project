import React ,{ useState } from 'react'
import Home from './Pages/Home'
import Movies from './Pages/Movies'
import Dashboard from './Pages/Dashboard'
import User from './Pages/User'
import Setting from './Pages/Setting'
import Profile from './Pages/Profile'
import './App.css'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import PageNotFound from './Pages/PageNotFound'

function App() {

  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/user/:id' element = {<User />}></Route>
        <Route path='/movies' element = {<Movies />}></Route>
        <Route path='/dashboard' element = {<Dashboard />}>
            <Route path='profile' element = {<Profile />}></Route>
            <Route path='setting' element = {<Setting />}></Route>
        </Route>
        <Route path='*' element = {<PageNotFound />}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
