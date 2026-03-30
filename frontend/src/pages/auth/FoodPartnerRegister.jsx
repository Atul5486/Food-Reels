import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/auth-shared.css';
import axios from 'axios';

const FoodPartnerRegister = () => {

  const navigate=useNavigate();
const [details,setDetails]=useState({
  businessName:'',
  phone:'',
  contactName:'',
  address:'',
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
  const response=await axios.post('http://localhost:3000/api/auth/food-partner/register',{
    name:details.businessName,
    email:details.email,
    password:details.password,
    phone:details.phone,
    address:details.address,
    contactName:details.contactName
  },{withCredentials:true})

  setDetails({
  businessName:'',
  phone:'',
  contactName:'',
  address:'',
  email:'',
  password:'',
  })
  console.log(response.data)
  navigate('/food-partner/login')
}


  return (
    <div className="auth-page-wrapper">
      <div className="auth-card" role="region" aria-labelledby="partner-register-title">
        <header>
          <h1 id="partner-register-title" className="auth-title">Partner sign up</h1>
          <p className="auth-subtitle">Grow your business with our platform.</p>
        </header>
        <nav className="auth-alt-action" style={{marginTop: '-4px'}}>
          <strong style={{fontWeight:600}}>Switch:</strong> <Link to="/user/register">User</Link> • <Link to="/food-partner/register">Food partner</Link>
        </nav>
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="field-group">
            <label htmlFor="businessName">Business Name</label>
            <input value={details.businessName} onChange={handleChange} id="businessName" name="businessName" placeholder="Tasty Bites" autoComplete="organization" />
          </div>
          <div className="two-col">
            <div className="field-group">
              <label htmlFor="contactName">Contact Name</label>
              <input value={details.contactName} onChange={handleChange}  id="contactName" name="contactName" placeholder="Jane Doe" autoComplete="name" />
            </div>
            <div className="field-group">
              <label htmlFor="phone">Phone</label>
              <input value={details.phone} onChange={handleChange}  id="phone" name="phone" placeholder="+1 555 123 4567" autoComplete="tel" />
            </div>
          </div>
            <div className="field-group">
              <label htmlFor="email">Email</label>
              <input value={details.email} onChange={handleChange}  id="email" name="email" type="email" placeholder="business@example.com" autoComplete="email" />
            </div>
          <div className="field-group">
            <label htmlFor="password">Password</label>
            <input value={details.password} onChange={handleChange}  id="password" name="password" type="password" placeholder="Create password" autoComplete="new-password" />
          </div>
          <div className="field-group">
            <label htmlFor="address">Address</label>
            <input value={details.address} onChange={handleChange}  id="address" name="address" placeholder="123 Market Street" autoComplete="street-address" />
            <p className="small-note">Full address helps customers find you faster.</p>
          </div>
          <button className="auth-submit" type="submit">Create Partner Account</button>
        </form>
        <div className="auth-alt-action">
          Already a partner? <Link to="/food-partner/login">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default FoodPartnerRegister;