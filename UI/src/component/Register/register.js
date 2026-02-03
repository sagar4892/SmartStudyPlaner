import "./register.css";
import { useState,useEffect } from 'react';
import axios from 'axios';
import { apiUrluser } from '../../apiURl';
import { useNavigate } from "react-router-dom";
import { useToast } from "../ToastComponent/toastComponent";

function Register(){
    const [role, setRole] = useState(localStorage.getItem('role'));
    useEffect(()=>{
        const interval = setInterval(()=>{
            setRole(localStorage.getItem("role"));
        }, 200);
        return () => clearInterval(interval);
    }, []);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const { showToast } = useToast();
    const navigate = useNavigate();

    // FORM VALIDATION...
    const validateForm = ()=>{
        if (!name.trim()) {
            showToast("error", "Full Name is Required ❌", 3000);
            return false;
        }
        else if (!email) {
            showToast("error", "Email is Required ❌", 3000);
            return false;
        }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("error", "Enter a valid email address ❌", 3000);
            return false;
        }
        else if (password.length < 6) {
            showToast("error", "Password must be at least 6 characters ❌", 3000);
            return false;
        }
        else if (confirmPassword !== password) {
             showToast("error", "Passwords do not match ❌", 3000);
            return false;
        }
        return true;
    };

    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(!validateForm()) return;
        
        try {
            const userDetail = {name, email, password};
            await axios.post(apiUrluser + "save", userDetail);
            
            showToast(
                "success",
                "Registration successful 🎉 Please verify your email 📧",
                3000
            );

            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");
        } catch (err) {
            // HANDLE DUPLICATE EMAIL...
            if (err.response?.data?.message) {
                showToast("error", err.response.data.message, 3000);
            } else {
                showToast("error", "Something went wrong ❌", 3000);
            }
        };
    };
    
    return (
        <>
            {!role && (
                <div className="register-wrapper d-flex align-items-center justify-content-center">
                    <div className="register-card text-center shadow-lg">
                        <h2>Create Account</h2>
                        <p className="text-muted mb-4">Join Smart Study Planner</p>

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input className="form-control"
                                    type="text"
                                    placeholder="Full Name"
                                    value={name}
                                    onChange={(e)=>setName(e.target.value)}/>
                            </div>

                            <div className="form-group">
                                <input className="form-control"
                                    type="email"
                                    placeholder="Email Address"
                                    value={email}
                                    onChange={(e)=>setEmail(e.target.value)}/>
                            </div>

                            <div className="form-group">
                                <input className="form-control"
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e)=>setPassword(e.target.value)}/>
                            </div>

                            <div className="form-group">
                                <input className="form-control"
                                    type="password"
                                    placeholder="Confirm Password"
                                    value={confirmPassword}
                                    onChange={(e)=>setConfirmPassword(e.target.value)}/>
                            </div>

                            <button className="btn btn-success btn-block register-btn mt-3">
                                Sign Up
                            </button>
                        </form>

                        <p className="switch-text mt-4">
                            Already have an account?  
                            <span onClick={() => navigate("/login")}> Sign in</span>
                        </p>

                    </div>
                </div>
            )}
        </>
    )
}

export default Register;