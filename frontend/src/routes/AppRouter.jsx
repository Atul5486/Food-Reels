import React from 'react'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import UserRegister from '../pages/auth/UserRegister'
import UserLogin from '../pages/auth/UserLogin'
import FoodPartnerLogin from '../pages/auth/FoodPartnerLogin'
import FoodPartnerRegister from '../pages/auth/FoodPartnerRegister'
import Home from '../pages/general/Home'
import CreateFood from '../pages/food-partner/CreateFood'
import Profile from '../pages/food-partner/Profile'
import BottomNav from '../Components/BottomNav'
import Saved from '../pages/general/Saved'
const AppRouter = () => {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<><Home/><BottomNav/></>}/>
        <Route path='/saved' element={<><Saved/><BottomNav/></>}/>

        <Route path='/user/register' element={<UserRegister/>}/>
        <Route path='/user/login' element={<UserLogin/>}/>
        <Route path='/food-partner/register' element={<FoodPartnerRegister/>}/>
        <Route path='/food-partner/login' element={<FoodPartnerLogin/>}/>
        <Route path='/food-partner/create-food' element={<CreateFood/>}/>
        <Route path='/food-partner/:id' element={<Profile/>}/>
      </Routes>
    </Router>
  )
}

export default AppRouter
