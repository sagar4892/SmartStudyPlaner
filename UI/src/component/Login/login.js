import './login.css';
import { useState,useEffect } from "react";
import axios from "axios";
import { apiUrluser } from "../../apiURl";
import { useNavigate } from "react-router-dom";
import { useToast } from "../ToastComponent/toastComponent.js";

function Login() {
    // const [role, setRole] = useState(localStorage.getItem('role'));
    // useEffect(()=>{
    //     const interval = setInterval(()=>{
    //         setRole(localStorage.getItem("role"));
    //     }, 200);
    //     return () => clearInterval(interval);
    // }, []);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { showToast } = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const userDetail = {email,password};
            const res = await axios.post(apiUrluser + "login", userDetail);
            const student = res.data.userDetail;

            // STORE DATA
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("_id", student._id);
            localStorage.setItem("name", student.name);
            localStorage.setItem("email", student.email);
            localStorage.setItem("status", student.status);
            localStorage.setItem("role", student.role);
            localStorage.setItem("info", student.info);

            window.dispatchEvent(new Event("storage"));

            showToast(
                "success",
                student.role === "admin"
                    ? "Admin Login Successfully 👑"
                    : "Student Login Successfully 🎉",
                3000
            );
            setTimeout(() => {
                navigate(
                    student.role === "admin" ? "/admin" : "/student"
                );
            }, 3000);

        } catch (err) {
            showToast(
                "error",
                "Invalid UserID or Password ❌",
                3000
            );
        }
    };

    return (
        <>
            <div className="login-wrapper d-flex justify-content-center align-items-center">
                <div className="login-card p-4 shadow-sm">
                    <h2 className="text-center mb-4">Login Here !!!</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group position-relative mb-3">
                            <input
                                type="email"
                                className="form-control pl-4"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group position-relative mb-3">
                            <input
                                type="password"
                                className="form-control pl-4"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        <p className="text-right mb-3 fpwd" onClick={() => navigate("/forgot-password")}>
                            Forgot Password?
                        </p>

                        <button type="submit" className="btn btn-primary btn-block login-btn mb-4">
                            Login Now
                        </button>

                        <p className="text-center switch-text">
                            Don't have an account? <span onClick={() => navigate("/register")}> Sign Up</span>
                        </p>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Login;