import './myTask.css';
import { useEffect,useState } from "react";
import axios from "axios";
import { apiTaskUrl } from "../../apiURl";

function MyTask () {
    const [tasks, setTasks] = useState([]);
    const [type, setType] = useState("Today");
    const studentId = localStorage.getItem("_id");

    useEffect(()=>{
        loadTasks(type);
    }, [type]);

    const loadTasks = (t) => {
        setType(t);
        axios.get(apiTaskUrl + "filter?studentId=" + studentId + "&type=" + t)
            .then(res => {setTasks(res.data);});
    };
    
    return (
        <>
            <section class="section-padding section-bg" id="section_2">
                <div class="container task-container">
                    <div class="row">
                        <div class="col-lg-12 col-12">
                            <div class="custom-text-box">
                                <div className="container py-5">

                                    <h3 className="mb-4 fw-bold task-title">
                                        📋 My Tasks
                                    </h3>

                                    <div className="mb-4">
                                        <button
                                            className={`btn me-2 btn-sm taskbtn ${type==="Today"?"btn-primary":"btn-outline-primary"}`}
                                            onClick={()=>loadTasks("Today")}>
                                            Today
                                        </button>

                                        <button
                                            className={`btn me-2 btn-sm taskbtn ${type==="Pending"?"btn-warning":"btn-outline-warning"}`}
                                            onClick={()=>loadTasks("Pending")}>
                                            Pending
                                        </button>

                                        <button
                                            className={`btn me-2 btn-sm taskbtn ${type==="Completed"?"btn-success":"btn-outline-success"}`}
                                            onClick={()=>loadTasks("Completed")}>
                                            Completed
                                        </button>

                                    </div>

                                    {tasks.length===0 && (
                                        <div className="alert alert-info">
                                            No tasks found
                                        </div>
                                    )}

                                    {tasks.map(t => (
                                        <div key={t._id} className="card task-card shadow-sm p-3 mb-2">
                                            <h6>{t.taskName}</h6>
                                            <small className="text-muted">
                                                Deadline: {new Date(t.deadline).toLocaleDateString("en-GB")}
                                            </small>
                                            <p className="mt-1">
                                                <span className="badge me-2">
                                                    {t.priority}
                                                </span>
                                                <span className={
                                                    "badge " +
                                                    (t.status==="Completed"
                                                    ?"bg-success"
                                                    :t.status==="In-Progress"
                                                    ?"bg-warning text-dark"
                                                    :"bg-danger")
                                                }>
                                                    {t.status}
                                                </span>
                                            </p>
                                        </div>
                                    ))}

                                </div>
                            </div>    
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default MyTask;
