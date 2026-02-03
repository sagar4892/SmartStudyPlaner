import './habitTracker.css'
import { useState } from "react";
import axios from "axios";
import { apiHabitUrl } from "../../apiURl";
import { useToast } from "../ToastComponent/toastComponent";

function HabitTracker({ onSaved }) {
  const { showToast } = useToast();
  const [sleepHours, setSleepHours] = useState("");
  const [focusLevel, setFocusLevel] = useState(5);
  const [mood, setMood] = useState("");
  const [studyHours, setStudyHours] = useState("");
  const [breakTime, setBreakTime] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!sleepHours || !studyHours || !breakTime) {
      showToast("error", "All Fields are Required ❌", 3000);
      return;
    }

    try {
      await axios.post(apiHabitUrl + "/save", {
        studentId: localStorage.getItem("_id"),
        studentName: localStorage.getItem("name"),
        sleepHours,
        focusLevel,
        studyHours,
        mood,
        breakTime,
        date: new Date().toISOString().slice(0, 10),
      });
      showToast("success", "Daily Habit Saved Successfully ✅", 3000);
      setTimeout(() => {onSaved();}, 1200);

    } catch (err) {
      console.log(err);
      showToast("error", "Failed to Save Habit ❌", 3000);
    }
  };

  return (
    <>
      <div className="habit-wrapper">
        <form className="habit-card" onSubmit={handleSubmit}>

          <h2>Daily Study Reflection</h2>
          <div className="form-group">
            <input
              type="number"
              className="form-control"
              placeholder="Sleep Hours (e.g. 7)"
              value={sleepHours}
              onChange={e => setSleepHours(e.target.value)}/>
          </div>

          <div className="form-group">
            <input
              type="number"
              className="form-control"
              placeholder="Study Hours (e.g. 4)"
              value={studyHours}
              onChange={e => setStudyHours(e.target.value)}/>
          </div>

          <div className="form-group">
            <input
              type="number"
              className="form-control"
              placeholder="Break Time in Minutes (e.g. 30)"
              value={breakTime}
              onChange={e => setBreakTime(e.target.value)}/>
          </div>

          <div className="form-group">
            <label>Focus Level: {focusLevel}/10</label>
            <input
              type="range"
              min="1"
              max="10"
              value={focusLevel}
              className="form-control-range"
              onChange={e => setFocusLevel(e.target.value)}/>
          </div>

          <div className="form-group">
            <select
              className="form-control"
              value={mood}
              onChange={e => setMood(e.target.value)}>
                <option>--- Select Mood ---</option>
                <option>Good 😊</option>
                <option>Okay 😐</option>
                <option>Stressed 😥</option>
                <option>Burnt Out 🤯</option>
            </select>
          </div>

          <button type="submit" className="habit-btn">
            💾 Save Today Habit
          </button>
        </form>
      </div>
    </>
  );
}

export default HabitTracker;