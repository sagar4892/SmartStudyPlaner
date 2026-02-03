import './studentHome.css';
import { Outlet,useLocation,useNavigate } from 'react-router-dom';
import axios from "axios";
import { apiTimeTableUrl,apiStudentDashboardUrl,apiUrluser } from '../../apiURl';
import { useEffect, useState } from 'react';

function StudentHome() {
    const navigate = useNavigate();
    const location = useLocation();
    const [data, setData] = useState(null);
    const [profileImg, setProfileImg] = useState("");
    const [photo, setPhoto] = useState(null);
    const studentId = localStorage.getItem("_id");
    const showBanner = location.pathname === "/student";

    // ----- LOAD DASHBOARD -----
    useEffect(()=>{
        axios.get(apiStudentDashboardUrl+"/fetch?studentId="+studentId)
            .then(res => setData(res.data));

        axios.get(apiUrluser+"fetch?_id="+studentId)
            .then(res =>{
                setProfileImg(res.data.profileImage);
            });
    }, [studentId]);

    // ----- UPLOAD PROFILE PHOTO -----
    const uploadPhoto = ()=>{
        if (!photo) {
            alert("Select Image First");
            return;
        }
        const form = new FormData();
        form.append("photo", photo);
        form.append("studentId", studentId);
        axios.post(apiUrluser + "upload-profile", form)
            .then(()=> {
                alert("Profile Picture Updated");
                window.location.reload();
            });
    };

    // ----- GENERATE TIMETABLE -----
    const generateTimetable = () => {
        axios.post(apiTimeTableUrl + "/generate", {studentId})
            .then((res)=>{
                console.log(res);
                navigate("/timetable");
            });
    };

    if (!data) {
        return <h3 className='text-center mt-5'>Loading...</h3>
    };
    
    return (
        <>
            {showBanner && (
                <section className="section-padding section-bg">
                    <div className="container">

                        {/* ===== Profile Card ===== */}
                        <div className="dbcard card shadow-sm mb-4">
                            <div className="card-body">
                                <div className="row align-items-center">

                                    <div className="col-12 col-md-2 text-center mb-3 mb-md-0">
                                        <img alt="Profile-Pic" src={profileImg
                                            ? "http://localhost:3001/uploads/" + profileImg
                                            : "/default.png"}
                                            className="rounded-circle"
                                            style={{ width: "90px", height: "90px", objectFit: "cover" }}/>
                                    </div>

                                    <div className="col-12 col-md-5">
                                        <h5 className="mb-1">Welcome 👋</h5>
                                        <p className="text-muted">Manage your dashboard & profile</p>
                                    </div>

                                    <div className="col-12 col-md-5">
                                        <div className="input-group input-group-sm">
                                            <div className='custom-file'>
                                                <input type="file"
                                                    className="custom-file-input" id='profilePhoto'
                                                    onChange={e => setPhoto(e.target.files[0])}/>
                                                <label className="custom-file-label" htmlFor="profilePhoto">
                                                    {photo ? photo.name : "Choose profile photo"}
                                                </label>
                                            </div>
                                            <div className="input-group-append">
                                                <button className="btn btn-primary" onClick={uploadPhoto}>
                                                    Upload
                                                </button>
                                            </div>
                                                
                                        </div>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* ===== Title ===== */}
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <h3 className="font-weight-bold stddb-title mb-0 ">
                                Student Dashboard
                            </h3>
                        </div>

                        {/* ===== Stats Section ===== */}
                        <div className="row">

                            {/* Task Progress */}
                            <div className="col-12 col-md-4 mb-3">
                                <div className="dbcard card h-100 shadow-sm text-center">
                                    <div className="card-body">
                                        <h6 className="text-muted">Task Progress</h6>
                                        <h2 className="text-success font-weight-bold">
                                            {data.tasks.progress}%
                                        </h2>
                                        <small className="text-muted">
                                            {data.tasks.completed}/{data.tasks.total} Completed
                                        </small>
                                        <div className="progress mt-3" style={{ height: "6px" }}>
                                            <div className="progress-bar bg-success" role="progressbar"
                                                style={{ width: `${data.tasks.progress}%` }}>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Burnout */}
                            <div className="col-12 col-md-4 mb-3">
                                <div className="dbcard card h-100 shadow-sm text-center">
                                    <div className="card-body">
                                        <h6 className="text-muted">Burnout Level</h6>
                                        <span className={ "badge badge-pill mt-2 " +
                                            (data.burnout.today === "High"
                                                ? "badge-danger"
                                                : data.burnout.today === "Medium"
                                                ? "badge-warning"
                                                : "badge-success")
                                            }>
                                            Today: {data.burnout.today}
                                        </span>
                                        <p className="mt-3 mb-1">
                                            Overall: <b>{data.burnout.overall}</b>
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Timetable */}
                            <div className="col-12 col-md-4 mb-3">
                                <div className="dbcard card h-100 shadow-sm text-center">
                                    <div className="card-body d-flex flex-column justify-content-center">
                                        <h6 className="text-muted">Smart Timetable</h6>
                                        <p className="text-muted small">
                                            Generate your daily smart plan
                                        </p>
                                        <button className="btn btn-primary btn-sm mb-2"
                                            onClick={generateTimetable}>
                                            Generate Timetable
                                        </button>
                                        <button className="btn btn-outline-secondary btn-sm"
                                            onClick={() => navigate("/timetable")}>
                                            View Timetable
                                        </button>
                                    </div>
                                </div>
                            </div>

                        </div>

                        {/* ===== Quick Actions ===== */}
                        <div className="row mt-2">
                            <div className="col-12">
                                <div className="dbcard card shadow-sm">
                                    <div className="card-body">
                                        <h6 className="font-weight-bold mb-3">⚡ Quick Actions</h6>
                                        <div className="row text-center">

                                            <div className="col-12 col-md-4 mb-2">
                                                <button className="btn btn-outline-primary btn-block btn-sm"
                                                    onClick={() => navigate("/mytask")}>
                                                    📋 My Tasks
                                                </button>
                                            </div>
                                            <div className="col-12 col-md-4 mb-2">
                                                <button className="btn btn-outline-success btn-block btn-sm"
                                                    onClick={() => navigate("/habit-analytics")}>
                                                    📊 Habit Analytics
                                                </button>
                                            </div>
                                            <div className="col-12 col-md-4 mb-2">
                                                <button className="btn btn-outline-warning btn-block btn-sm" id='historybtn'
                                                    onClick={() => navigate("/habit-history")}>
                                                    📖 Habit History
                                                </button>
                                            </div>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            )}

            {/* Nested Admin Pages Render Here */}
            <div>
                <Outlet />
            </div>
        </>
    );
}

export default StudentHome;