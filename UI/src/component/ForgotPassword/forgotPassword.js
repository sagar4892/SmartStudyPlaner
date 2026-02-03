import './forgotPassword.css';
import { useState } from "react";
import axios from "axios";
import { apiUrluser } from "../../apiURl";
import { useToast } from "../ToastComponent/toastComponent";
import { useNavigate } from "react-router-dom";

function ForgotPassword () {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const { showToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email) {
            showToast("error", "Email is Required ❌", 3000);
            return;
        }

        try {
            setLoading(true);
            const res = await axios.post(apiUrluser+"forgot-password", {email});

            showToast(
                "success",
                res.data.msg || "Reset link sent to your email 📧",
                3000
            );

            // send back to login page...
            setTimeout(() => {
                navigate("/aboutus");
            }, 3000);
        } catch (err) {
            showToast(
                "error",
                err.response?.data?.msg || "Something Went Wrong ❌",
                3000
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="fpwd-wrapper d-flex justify-content-center align-items-center">
                <div className="fpwd-card p-4 shadow-sm">
                    <h2 className="text-center mb-3">Forgot Password</h2>
                    <p className="text-center text-muted mb-4">
                        Enter your registered email to receive a reset link
                    </p>

                    <form onSubmit={handleSubmit}>
                        <div className="form-group mb-4">
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email Address"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required/>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary btn-block fpwd-btn"
                            disabled={loading}>
                            {loading ? "Sending..." : "Send Reset Link"}
                        </button>

                        <p className="text-center mt-4 back-login">
                            Remembered password?{" "}
                            <span onClick={() => navigate("/login")}>
                                Login
                            </span>
                        </p>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ForgotPassword;