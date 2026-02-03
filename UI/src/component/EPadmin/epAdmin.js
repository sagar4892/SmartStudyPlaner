import './epAdmin.css';
import { useState,useEffect } from "react";
import axios from 'axios';
import { apiUrluser } from '../../apiURl';
import { useToast } from "../ToastComponent/toastComponent";

function EPadmin() {
    const { showToast } = useToast();
    const [editMode, setEditMode] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [gender, setGender] = useState("");
    const [address, setAddress] = useState("");
    const [city, setCity] = useState("");

    useEffect(() => {
        const fetchDetail = async () => {
        try {
                const res = await axios.get(apiUrluser+"fetch?email="+localStorage.getItem("email"));
                setName(res.data[0].name);
                setEmail(res.data[0].email);
                setMobile(res.data[0].mobile);
                setGender(res.data[0].gender);
                setAddress(res.data[0].address);
                setCity(res.data[0].city);
            } catch (err) {
                showToast("error", "Failed to Fetch Admin Data ❌", 3000);
            }
        };
        fetchDetail();
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.patch(apiUrluser + "update?email=" + email, {
            "name":name,
            "mobile":mobile,
            "gender":gender,
            "address":address,
            "city":city
        })
        .then((res)=>{
            showToast("success", "Profile Updated Successfully ✅", 3000);
            setEditMode(false);
        }) .catch ((err)=>{
            showToast("error", "Profile Updation Failed ❌", 3000);
        });
    };

    return (
        <>
          <div className="ep-wrapper d-flex justify-content-center align-items-center">
                <div className="ep-card shadow-sm">
                    
                    <div className="ep-header">
                        <h2>Edit Profile</h2>
                        <button
                            type="button"
                            className="edit-btn"
                            onClick={() => setEditMode(true)}
                        >
                            ✏️
                        </button>
                    </div>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Full Name"
                                value={name}
                                onChange={e => setName(e.target.value)}
                                disabled={!editMode}
                            />
                        </div>

                        <div className="form-group mb-3">
                            <input
                                type="email"
                                className="form-control"
                                placeholder="Email"
                                value={email}
                                disabled
                            />
                        </div>

                        <div className="form-group mb-3">
                            <input
                                type="tel"
                                className="form-control"
                                placeholder="Mobile Number"
                                value={mobile}
                                onChange={e => setMobile(e.target.value)}
                                disabled={!editMode}
                            />
                        </div>

                        <div className="form-group mb-3 gender-group">
                            <label>
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Male"
                                    checked={gender === "Male"}
                                    onChange={e => setGender(e.target.value)}
                                    disabled={!editMode}
                                /> Male
                            </label>

                            <label>
                                <input
                                    type="radio"
                                    name="gender"
                                    value="Female"
                                    checked={gender === "Female"}
                                    onChange={e => setGender(e.target.value)}
                                    disabled={!editMode}
                                /> Female
                            </label>
                        </div>

                        <div className="form-group mb-3">
                            <textarea
                                className="form-control"
                                placeholder="Address"
                                rows="3"
                                value={address}
                                onChange={e => setAddress(e.target.value)}
                                disabled={!editMode}
                            />
                        </div>

                        <div className="form-group mb-4">
                            <select
                                className="form-control"
                                value={city}
                                onChange={e => setCity(e.target.value)}
                                disabled={!editMode}
                            >
                                <option value="">-- Select City --</option>
                                <option value="Indore">Indore</option>
                                <option value="Bhopal">Bhopal</option>
                                <option value="Ujjain">Ujjain</option>
                                <option value="Dewas">Dewas</option>
                                <option value="Pune">Pune</option>
                                <option value="Banglore">Banglore</option>
                                <option value="Delhi">Delhi</option>
                            </select>
                        </div>

                        {editMode && (
                            <button type="submit" className="btn btn-success btn-block">
                                Update Profile
                            </button>
                        )}
                    </form>
                </div>
            </div>  
        </>
    )
}

export default EPadmin;