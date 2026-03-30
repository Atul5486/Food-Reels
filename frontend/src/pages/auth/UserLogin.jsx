import React, { useState } from 'react';
import '../../styles/auth-shared.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {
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
console.log(details)

const handleSubmit=async (e)=>{
  e.preventDefault();
  const response=await axios.post('http://localhost:3000/api/auth/user/login',{
    email:details.email,
    password:details.password
  },{withCredentials:true})

  setDetails({
    email:'',
    password:'',
  })
  console.log(response.data)
  navigate('/');
}

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" role="region" aria-labelledby="user-login-title">
        <header>
          <h1 id="user-login-title" className="auth-title">Welcome back</h1>
          <p className="auth-subtitle">Sign in to continue your food journey.</p>
        </header>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="email">Email</label>
            <input value={details.email} onChange={handleChange}  id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" />
          </div>
          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input value={details.password} onChange={handleChange}  id="password" name="password" type="password" placeholder="••••••••" autoComplete="current-password" />
          </div>
          <button className="auth-submit" type="submit">Sign In</button>
        </form>
        <div className="auth-alt-action">
          New here? <a href="/user/register">Create account</a>
        </div>
      </div>
    </div>
  );
};

export default UserLogin;