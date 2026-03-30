import React, { useState } from 'react';
import '../../styles/auth-shared.css';
import axios from 'axios';
import { useNavigate,Link } from 'react-router-dom';

const FoodPartnerLogin = () => {

  const navigate=useNavigate();
const [details,setDetails]=useState({
  email:'',
  password:'',
})

const handleChange=(e)=>{
  const name=e.target.name;
  const value=e.target.value;
  setDetails({...details,[name]:value});
}
const handleSubmit=async (e)=>{
  e.preventDefault();
  await axios.post('http://localhost:3000/api/auth/food-partner/login',{
    email:details.email,
    password:details.password
  },{withCredentials:true})

  setDetails({
    email:'',
    password:'',
  })
  navigate('/food-partner/create-food')
}

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" role="region" aria-labelledby="partner-login-title">
        <header>
          <h1 id="partner-login-title" className="auth-title">Partner login</h1>
          <p className="auth-subtitle">Access your dashboard and manage orders.</p>
        </header>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input onChange={handleChange} value={details.email} id="email" name="email" type="email" placeholder="business@example.com" autoComplete="email" />
          </div>
          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input onChange={handleChange} value={details.password} id="password" name="password" type="password" placeholder="Password" autoComplete="current-password" />
          </div>
          <button className="auth-submit" type="submit">Sign In</button>
        </form>
        <div className="auth-alt-action">
          New partner? <Link to="/food-partner/register">Create an account</Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerLogin;