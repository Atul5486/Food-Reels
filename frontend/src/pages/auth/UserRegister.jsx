import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth-shared.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserRegister = () => {

    const navigate=useNavigate();

    const [details,setDetails] = useState({
        firstName:'',
        lastName:'',
        email:'',
        password:'',
    })
    const handleChange=(e)=>{
        const value=e.target.value;
        const name=e.target.name;
        setDetails({...details,[name]:value});
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const response=await axios.post('http://localhost:3000/api/auth/user/register',{
            fullName:`${details.firstName} ${details.lastName}`,
            email:details.email,
            password:details.password
        },{
            withCredentials:true
        })
        setDetails({
        firstName:'',
        lastName:'',
        email:'',
        password:'',
        })
        console.log(response.data)
        navigate('/user/login');
    }
    return (
        <div className="auth-page-wrapper">
            <div className="auth-card" role="region" aria-labelledby="user-register-title">
                <header>
                    <h1 id="user-register-title" className="auth-title">Create your account</h1>
                    <p className="auth-subtitle">Join to explore and enjoy delicious meals.</p>
                </header>
                <nav className="auth-alt-action" style={{ marginTop: '-4px' }}>
                    <strong style={{ fontWeight: 600 }}>Switch:</strong> <Link to="/user/register">User</Link> • <Link to="/food-partner/register">Food partner</Link>
                </nav>
                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="two-col">
                        <div className="field-group">
                            <label htmlFor="firstName">First Name</label>
                            <input value={details.firstName}
                             id="firstName"
                             name="firstName"
                             placeholder="Jane"
                             autoComplete="given-name"
                             onChange={handleChange}
                             />
                        </div>
                        <div className="field-group">
                            <label htmlFor="lastName">Last Name</label>
                            <input
                            value={details.lastName}
                            id="lastName"
                            name="lastName" 
                            placeholder="Doe" 
                            autoComplete="family-name" 
                            onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div className="field-group">
                        <label htmlFor="email">Email</label>
                        <input
                        value={details.email}
                         id="email"
                        name="email" 
                        type="email" 
                        placeholder="you@example.com" 
                        autoComplete="email" 
                        onChange={handleChange}
                        />
                    </div>
                    <div className="field-group">
                        <label htmlFor="password">Password</label>
                        <input
                        value={details.password}
                        id="password" 
                        name="password" 
                        type="password" 
                        placeholder="••••••••" 
                        autoComplete="new-password" 
                        onChange={handleChange}
                        />
                    </div>
                    <button className="auth-submit" type="submit">Sign Up</button>
                </form>
                <div className="auth-alt-action">
                    Already have an account? <Link to="/user/login">Sign in</Link>
                </div>
            </div>
        </div>
    );
};

export default UserRegister;