import './burnout.css';
import { useEffect, useState } from "react";
import axios from "axios";
import { apiBurnoutUrl } from '../../apiURl';

function BurnoutStatus(){
  const [data, setData] = useState(null);
  const studentId = localStorage.getItem("_id");

  useEffect(()=>{
    axios.post(apiBurnoutUrl + "/calculate", {studentId})
      .then(res => setData(res.data));
  }, [studentId]);

  if(!data) {
    return (
      <div className="burnout-spinner">
        <div className="spinner-border text-primary" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  // Determine color and progress width
  const levelConfig = {
    Low: {
      color: "success",
      width: 33,
      img: "/assets/img/burnout/low.png",
      size: { width: "100px", height: "100px" },
      msg: "Great job! Keep it up"
    },
    Medium: {
      color: "warning",
      width: 66,
      img: "/assets/img/burnout/medium.png",
      size: { width: "100px", height: "100px" },
      msg: "Balance study & rest"
    },
    High: {
      color: "danger",
      width: 100,
      img: "/assets/img/burnout/high.png",
      size: { width: "100px", height: "100px" },
      msg: "Take a break, reduce workload"
    }
  };

  const { color, width, img, size, msg } = levelConfig[data.level];

  return (
    <>
      <div className="burnout-wrapper">
        <div className={`burnout-card shadow-lg bg-${color}-soft`}>

          {/* IMAGE */}
          <div className="text-center mb-3">
            <img src={img} alt={data.level} className="burnout-image" style={{width:size.width,height:size.height}}/>
            <h2 className={`fw-bold text-${color} mt-2`}>
              {data.level} Burnout
            </h2>
            <p className="text-muted">Score: {data.score}/10</p>
          </div>

          {/* PROGRESS */}
          <div className="progress burnout-progress mb-3">
            <div
              className={`progress-bar bg-${color}`}
              style={{ width: `${width}%` }}
              />
            </div>

          {/* MESSAGE */}
          <div className={`alert alert-${color} text-center mb-0`}>
            {msg}
          </div>

        </div>
      </div>
    </>
  );
}

export default BurnoutStatus;