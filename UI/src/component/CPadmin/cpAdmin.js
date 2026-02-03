import './cpAdmin.css';
import { useState } from "react";
import axios from 'axios';
import { apiUrluser } from '../../apiURl';
import { useToast } from "../ToastComponent/toastComponent";

function CPadmin() {
    const { showToast } = useToast();
    const [oldPass, setOldPass] = useState("");
    const [newPass, setNewPass] = useState("");
    const [confirmPass, setConfirmPass] = useState("");
    const [loading, setLoading] = useState(false);
    
    const handleSubmit = async(e) => {
        e.preventDefault();
        
        // 1️⃣ Empty check
        if (!oldPass || !newPass || !confirmPass) {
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
            setNewPass("");
            setConfirmPass("");
            return;
        }
        try {
            setLoading(true);

            await axios.patch(apiUrluser + "change-password", {
                email: localStorage.getItem("email"),
                oldPassword: oldPass,
                newPassword: newPass
            });

            showToast("success", "Password Changed Successfully ✅", 3000);
            setOldPass("");
            setNewPass("");
            setConfirmPass("");            
        } catch (err) {
            showToast("error", "Password Update Failed ❌", 3000);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="cp-wrapper d-flex justify-content-center align-items-center">
                <div className="cp-card shadow-sm">

                    <div className="cp-header">
                        <h2>Change Password</h2>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group mb-3">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Old Password"
                                value={oldPass}
                                onChange={(e) => setOldPass(e.target.value)}
                            />
                        </div>

                        <div className="form-group mb-3">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="New Password"
                                value={newPass}
                                onChange={(e) => setNewPass(e.target.value)}
                            />
                        </div>

                        <div className="form-group mb-4">
                            <input
                                type="password"
                                className="form-control"
                                placeholder="Confirm Password"
                                value={confirmPass}
                                onChange={(e) => setConfirmPass(e.target.value)}
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn btn-success btn-block"
                            disabled={loading}
                        >
                            {loading ? "Updating..." : "Update Password"}
                        </button>

                    </form>
                </div>
            </div>
        </>
    )
}

export default CPadmin;