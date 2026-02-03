import './createPlanner.css';
import { useEffect, useState } from "react";
import axios from "axios";
import { apiClassUrl,apiSubjectUrl,apiTopicUrl,apiStudyPlannerUrl } from "../../apiURl";
import { useToast } from "../ToastComponent/toastComponent";

function CreatePlanner() {
  const { showToast } = useToast();
  const [classDetail, setClassDetail] = useState([]);
  const [subjectDetail, setSubjectDetail] = useState([]);
  const [topicDetail,setTopicDetail] = useState([]);
  const [classId, setClassId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [studyHours, setStudyHours] = useState("");
  const [examDate, setExamDate] = useState("");

  const studentId = localStorage.getItem("_id");

  // FETCH CLASSES...
  useEffect(()=>{
    axios.get(apiClassUrl+"fetch")
    .then((res)=>{
      setClassDetail(res.data);
    }) .catch ((err)=>{
      showToast("error", "Error in Fetching Class List ❌", 3000);
    });
  }, [showToast]);
   
  // LOAD SUBJECTS...
  const loadSubjects = (clsId) => {
    setClassId(clsId);
    setSubjectId("");
    setSubjectDetail([]);
    setTopicDetail([]);
    setSelectedTopics([]);
    
    if (!clsId) return;

    axios.get(apiSubjectUrl+"fetch?classId="+clsId)
    .then((res)=>{
      setSubjectDetail(res.data);
    }) .catch ((err)=>{
      showToast("error", "Error in Fetching Subject List ❌", 3000);
    });
  };
  
  // LOAD TOPICS...
  const loadTopics = (subId) => {
    setSubjectId(subId);
    setSelectedTopics([]);
    setTopicDetail([]);

    if (!subId) return;

    axios.get(apiTopicUrl+"fetch?classId="+classId+"&subjectId="+subId)
    .then((res)=>{
      setTopicDetail(res.data);
    }) .catch ((err)=>{
      showToast("error", "Error in Fetching Topic List ❌", 3000);
    });
  };

  // TOGGLE TOPICS...
  const toggleTopic = (id) => {
    if (selectedTopics.includes(id)) {
      setSelectedTopics(selectedTopics.filter(tid => tid !== id));
    } 
    else {
      setSelectedTopics([...selectedTopics, id]);
    }
  };

  // ✅ build topic objects (schema-ready)
  const selectedTopicObject = topicDetail
    .filter(t => selectedTopics.includes(t._id))
    .map(t => ({
      topicId: t._id,
      topicName: t.topicName
    }));

  // SUBMIT PLANNER...
  const handleSubmit = async() => {
    if (!classId || !subjectId || selectedTopicObject.length === 0 || !studyHours || !examDate) {
      showToast("error", "All Fields are Required ❌", 3000);
      return;
    }

    const safeStudyHours = Number(studyHours);
    if (safeStudyHours <= 0) {
      showToast("error", "Daily Study Hours must be Greater than 0 ❌", 3000);
      return;
    }

    const payload = {
      studentId,classId,subjectId,
      className: classDetail.find(c => c._id === classId)?.className || "",
      subjectName: subjectDetail.find(s => s._id === subjectId)?.subjectName || "",
      topics: selectedTopics,
      studyHours: Number(studyHours),
      examDate
    }
    console.log("Payload before axios:", payload);

    try {
      await axios.post(apiStudyPlannerUrl+"save", payload);

      showToast("success", "Smart Study Plan Created Successfully ✅", 3000);

      // RESET FORM
      setClassId("");
      setSubjectId("");
      setSelectedTopics([]);
      setStudyHours("");
      setExamDate("");
      setSubjectDetail([]);
      setTopicDetail([]);
    } catch (err) {
      console.log(err);
      showToast("error", "Failed to Create Study Plan ❌", 3000);
    }
  };
    
  return  (
    <>
      <div className="planner-wrapper">
            <form className="planner-card" onSubmit={e => { e.preventDefault(); handleSubmit(); }}>
                <h2>Create Your Smart Study Plan</h2>

                <div className="form-group">
                    <select className="form-control" value={classId} onChange={e => loadSubjects(e.target.value)} required>
                        <option value="">--- Select Class ---</option>
                        {classDetail.map(cls => (
                            <option key={cls._id} value={cls._id}>{cls.className}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <select className="form-control" value={subjectId} onChange={e => loadTopics(e.target.value)} required>
                        <option value="">--- Select Subject ---</option>
                        {subjectDetail.map(sub => (
                            <option key={sub._id} value={sub._id}>{sub.subjectName}</option>
                        ))}
                    </select>
                </div>

                <div className="form-group">
                    <label>Select Topics</label>
                    <div className="topic-list">
                        {topicDetail.map(t => (
                            <div key={t._id} className="checkbox">
                                <input type="checkbox" value={t._id} checked={selectedTopics.includes(t._id)} onChange={() => toggleTopic(t._id)} />
                                <label>{t.topicName} <span>({t.difficulty})</span></label>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="form-group">
                    <input type="number" className="form-control" placeholder="Daily Study Hours" value={studyHours} onChange={e => setStudyHours(e.target.value)} required />
                </div>

                <div className="form-group">
                  <label>Exam Date</label>
                  <input type="date" className="form-control" placeholder='Exam Date' value={examDate} onChange={e => setExamDate(e.target.value)} required />
                </div>

                <button type="submit" className="planner-btn">🚀 Generate My Smart Plan</button>
            </form>
        </div>
    </>
  )
}

export default CreatePlanner;