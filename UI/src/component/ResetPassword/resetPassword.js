import './resetPassword.css';
import { useState,useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from 'axios';
import { apiUrluser } from '../../apiURl';
import { useToast } from "../ToastComponent/toastComponent";

function ResetPassword() {
    const { token } = useParams();   // token from URL
    const navigate = useNavigate();
    const { showToast } = useToast();
    const [newPass, setNewPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(()=>{
        if (!token) {
            showToast("error","Invalid Reset Link ❌",3000);
            navigate("/forgot-password");
            return null;
        }
    },[token, navigate, showToast]);

    const handleSubmit = async(e) => {
        e.preventDefault();

        // 1️⃣ Empty check
        if (!newPass || !confirmPass) {
            showToast("error", "All Fields are Required ❌", 3000);
            return;
        }
        // 2️⃣ New password rules
        if (newPass.length < 6) {
            showToast("error", "Password must be at least 6 characters ❌", 3000);
            return;
        }
        if (newPass !== confirmPass) {
            showToast("error", "Password do not Match ❌", 3000);
            return;
        }
        try {
            setLoading(true);

            // 3️⃣ Update password
            const res = await axios.post(apiUrluser+`reset-password/${token}`,{password:newPass});
            showToast("success", res.data.msg || "Password Reset Successfully 🔐", 3000);

            // redirect to login
            setTimeout(() => {
                navigate("/aboutus");
            }, 3000);
        } catch (err) {
            showToast("error", err.response?.data?.msg || "Invalid or Expired Link ❌", 3000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="rpwd-wrapper d-flex justify-content-center align-items-center">
                <div className="rpwd-card p-4 shadow-sm">
                    <h2 className="text-center mb-4">Reset Password</h2>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group mb-3">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="New Password"
                                value={newPass}
                                onChange={(e) => setNewPass(e.target.value)}
                                required/>
                        </div>

                        <div className="form-group mb-4">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Confirm Password"
                                value={confirmPass}
                                onChange={(e) => setConfirmPass(e.target.value)}
                                required/>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-block rpwd-btn"
                            disabled={loading}>
                            {loading ? "Resetting..." : "Reset Password"}
                        </button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ResetPassword;