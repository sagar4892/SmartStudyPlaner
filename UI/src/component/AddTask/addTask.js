import './addTask.css';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from "react";
import axios from "axios";
import { apiStudyPlannerUrl, apiTaskUrl } from '../../apiURl';
import { useToast } from "../ToastComponent/toastComponent";
import HabitTracker from '../HabitTracker/habitTracker.js';

function AddTask() {
  const { showToast } = useToast();
  const [plans, setPlans] = useState([]);
  const [planTopics, setPlanTopics] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [planId, setPlanId] = useState("");
  const [topicId, setTopicId] = useState("");
  const [taskName, setTaskName] = useState("");
  const [deadline, setDeadline] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [showHabitTracker, setShowHabitTracker] = useState(false);
  const navigate = useNavigate();

  const studentId = localStorage.getItem("_id");

  // LOAD PLANS
  useEffect(() => {
    axios.get(apiStudyPlannerUrl + "fetch?studentId=" + studentId)
      .then(res => setPlans(res.data))
      .catch(() => showToast("error", "Failed to Load Plans ❌", 3000));
  }, [studentId, showToast]);

  // LOAD TOPICS
  const loadPlanTopics = (pid) => {
    setPlanId(pid);
    setPlanTopics([]);
    setTasks([]);

    if (!pid) return;

    axios.get(apiStudyPlannerUrl + "topics?planId=" + pid)
      .then(res => {
        setPlanTopics(res.data)})
      .catch(() => showToast("error", "Failed to Load Topics ❌", 3000));
  };

  // LOAD TASKS
  const loadTasks = (tid) => {
    setTopicId(tid);
    if (!tid) return;

    axios.get(apiTaskUrl + "fetch?studentId=" + studentId + "&planId=" + planId + "&topicId=" + tid)
      .then(res => setTasks(res.data))
      .catch(() => showToast("error", "Failed to Load Tasks ❌", 3000));
  };

  // ADD TASK
  const addTask = () => {
    if (!taskName || !deadline) {
      showToast("error", "All Fields are Required ❌", 3000);
      return;
    }

    axios.post(apiTaskUrl + "save", {
      studentId,
      planId,
      topicId,
      taskName,
      priority,
      deadline
    }).then(() => {
      showToast("success", "Task Added Successfully ✅", 3000);
      setTaskName("");
      setDeadline("");
      loadTasks(topicId);
    }).catch(() => {
      showToast("error", "Failed to Add Task ❌", 3000);
    });
  };

  // UPDATE STATUS
  const updateStatus = (id, status) => {
    const studentName = localStorage.getItem("name");
    axios.patch(apiTaskUrl + "update/" + id, { status, studentId, studentName })
      .then((res) => {
        showToast("success", `Task marked as "${status}" ✅`, 3000);
        if (res.data.showHabitTracker) {
          setShowHabitTracker(true);
        }
        if (status==="Completed") {
          showToast("success", "👉 Click Here to Update Habit", 7000, () => navigate("/edit-habit"));
        }
        loadTasks(topicId);
      }) .catch((err) => {
        showToast("error", "Status Update Failed ❌", 3000)
      });
  };

  const getStatusColor = (status) => {
    if (status === "Completed") return "green";
    if (status === "In-Progress") return "orange";
    return "red"; // To-Do
  };

  return (
    <>
      {showHabitTracker && (
        <div className="habit-modal-overlay">
          <div className="habit-modal">
            <HabitTracker onSaved={() => setShowHabitTracker(false)} />
          </div>
        </div>
      )}

      <div className="task-wrapper">
        <div className="task-card">
          <h2>📋 My Study Tasks</h2>

          {/* SELECT PLAN */}
          <div className="form-group">
            <select className="form-control" onChange={e => loadPlanTopics(e.target.value)} value={planId}>
              <option value="">--- Select Plan ---</option>
              {plans.map(p => (
                <option key={p._id} value={p._id}>
                  {p.className} | {p.subjectName} | Exam: {new Date(p.examDate).toDateString()}
                </option>
              ))}
            </select>
          </div>

          {/* SELECT TOPIC */}
          <div className="form-group">
            <select className="form-control" onChange={e => loadTasks(e.target.value)} value={topicId}>
              <option value="">--- Select Topic ---</option>
              {planTopics.map(t => (
                <option key={t._id} value={t.topicId}>
                  {t.topicName} <span>({t.difficulty})</span>
                </option>
              ))}
            </select>
          </div>

          {/* ADD TASK */}
          <div className="add-task-section">
            <h4>➕ Add New Task</h4>
            <div className="row align-items-end">
              <div className="col-md-5 col-sm-12 form-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter task name"
                  value={taskName}
                  onChange={e => setTaskName(e.target.value)}
                />
              </div>
              <div className="col-md-3 col-sm-6 form-group">
                <label>Deadline</label>
                <input
                  type="date"
                  className="form-control"
                  value={deadline}
                  onChange={e => setDeadline(e.target.value)}
                />
              </div>
              <div className="col-md-2 col-sm-6 form-group">
                <label>Priority</label>
                <select
                  className="form-control"
                  value={priority}
                  onChange={e => setPriority(e.target.value)}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
              <div className="col-md-2 col-sm-12 form-group">
                <button className="task-btn" onClick={addTask}>Add Task</button>
              </div>
            </div>
          </div>

          {/* TASK LIST */}
          <h4>📌 My Tasks</h4>
          {tasks.map(t => (
            <div key={t._id} className="task-item">
              <div className="task-left">
                <span className="status-dot" style={{ backgroundColor: getStatusColor(t.status) }}></span>
                <div className="task-info">
                  <strong>{t.taskName}</strong>
                  <small> Priority: {t.priority} | Deadline: {new Date(t.deadline).toDateString()}</small>
                </div>
              </div>
              <div className="task-right">
                <select
                  className="form-control"
                  value={t.status}
                  onChange={e => updateStatus(t._id, e.target.value)}
                >
                  <option>To-Do</option>
                  <option>In-Progress</option>
                  <option>Completed</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default AddTask;