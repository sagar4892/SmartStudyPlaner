import './habitEdit.css'
import { useState,useEffect } from "react";
import axios from "axios";
import { apiHabitUrl } from "../../apiURl";
import { useToast } from "../ToastComponent/toastComponent";

function EditHabit() {
  const { showToast } = useToast();
  const [editMode, setEditMode] = useState(false);
  const [sleepHours, setSleepHours] = useState("");
  const [studyHours, setStudyHours] = useState("");
  const [breakTime, setBreakTime] = useState("");
  const [focusLevel, setFocusLevel] = useState("");
  const [mood, setMood] = useState("");

  useEffect(()=>{
    const fetchDetail = async ()=>{
      try {
        const studentId = localStorage.getItem("_id");
        const res = await axios.get(`${apiHabitUrl}/fetch/${studentId}`);
        const habit = res.data;
        setSleepHours(habit.sleepHours);
        setStudyHours(habit.studyHours);
        setBreakTime(habit.breakTime);
        setFocusLevel(habit.focusLevel);
        setMood(habit.mood);
      } catch (err) {
        showToast("error", "Failed to Fetch Data ❌", 3000);
        console.log(err);
      }
    };
    fetchDetail();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const studentId = localStorage.getItem("_id");
    const studentName = localStorage.getItem("name");
    try {
      await axios.patch(`${apiHabitUrl}/edit-habit?studentId=${studentId}`, {
        studentId, studentName,
        sleepHours, studyHours, breakTime,
        focusLevel, mood
      });
      showToast("success", "Habit Updated ✅", 3000);
      setEditMode(false);
    } catch (err) {
      console.log(err);
      showToast("error", "Failed to Update Habit ❌", 3000);
    }
  };

  return (
    <>
      <div className="edhabit-wrapper d-flex justify-content-center align-items-center">
        <div className="edhabit-card shadow-sm">

          <div className="edhabit-header">
            <h2>Edit Daily Habit</h2>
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
              <label className="edhabit-label">Sleep Hours</label>
              <input
                type="number"
                className="form-control"
                value={sleepHours}
                onChange={e => setSleepHours(e.target.value)}
                disabled={!editMode}
              />
            </div>

            <div className="form-group mb-3">
              <label className="edhabit-label">Study Hours</label>
              <input
                type="number"
                className="form-control"
                value={studyHours}
                onChange={e => setStudyHours(e.target.value)}
                disabled={!editMode}
              />
            </div>

            <div className="form-group mb-3">
              <label className="edhabit-label">Break Time (minutes)</label>
              <input
                type="number"
                className="form-control"
                value={breakTime}
                onChange={e => setBreakTime(e.target.value)}
                disabled={!editMode}
              />
            </div>

            <div className="form-group mb-3">
              <label className="edhabit-label">
                Focus Level: <span className="focus-value">{focusLevel}/10</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                className="form-control-range"
                value={focusLevel}
                onChange={e => setFocusLevel(e.target.value)}
                disabled={!editMode}
              />
            </div>

            <div className="form-group mb-4">
              <label className="edhabit-label">Mood</label>
              <select
                className="form-control"
                value={mood}
                onChange={e => setMood(e.target.value)}
                disabled={!editMode}
              >
                <option value="">-- Select Mood --</option>
                <option>Good 😊</option>
                <option>Okay 😐</option>
                <option>Stressed 😥</option>
                <option>Burnt Out 🤯</option>
              </select>
            </div>

            {editMode && (
              <button type="submit" className="btn btn-success btn-block">
                Update Habit
              </button>
            )}
          </form>
        </div>
      </div>
    </>
  );
}

export default EditHabit;