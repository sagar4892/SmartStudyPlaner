import './addTopics.css';
import { useState,useEffect } from "react";
import axios from "axios";
import { apiClassUrl,apiSubjectUrl,apiTopicUrl } from "../../apiURl";
import { useToast } from "../ToastComponent/toastComponent";

function AddTopics () {
    const { showToast } = useToast();
    const [classDetail, setClassDetail] = useState([]);
    const [subjectDetail, setSubjectDetail] = useState([]);
    const [classId, setClassId] = useState("");
    const [subjectId, setSubjectId] = useState("");
    const [className, setClassName] = useState("");
    const [subjectName, setSubjectName] = useState("");
    const [topicInput, setTopicInput] = useState("");
    const [difficulty, setDifficulty] = useState("Easy");
    const [time, setTime] = useState("");

    // FETCH CLASSES ON MOUNT...
    useEffect(()=>{
        axios.get(apiClassUrl + "fetch")
        .then (res => setClassDetail(res.data))
        .catch (()=>{
            showToast("error", "Error in Fetching Class List ❌", 3000);
        });
    }, [showToast]);

    // LOAD SUBJECTS BASED ON SELECTED CLASS...
    const loadSubjects = (selectedClassId) => {
        setClassId(selectedClassId);
        setSubjectId("");
        setSubjectName("");
        setSubjectDetail([]);

        if (!selectedClassId) return;

        axios.get(apiSubjectUrl + "fetch?classId="+ selectedClassId)
        .then (res => setSubjectDetail(res.data))
        .catch (() => {
            showToast("error", "Error in Fetching Subject List ❌", 3000);
        });
    };

    // SUBMIT TOPICS...
    const handleSubmit = async(e) => {
        e.preventDefault();
    
        if (!classId || !subjectId || !className || !subjectName || !topicInput || !time) {
            showToast("error", "All Fields are Required ❌", 3000);
            return;
        }
        // SPLIT TOPICS BY COMMA...
        const topicArray = topicInput.split(',').map(t => t.trim()).filter(t => t);
        
        try {
            const results = await Promise.allSettled(
                topicArray.map(topic => axios.post(apiTopicUrl + "save", {
                    classId: classId,
                    subjectId: subjectId,
                    className: className,
                    subjectName: subjectName,
                    topicName:topic.trim(),
                    difficulty:difficulty,
                    estimatedTime: Number(time)
                }))
            );
            const successCount = results.filter(r => r.status === "fulfilled").length;
            const failedCount = results.filter(r => r.status === "rejected").length;

            if (successCount>0 && failedCount===0) {
                showToast("success", "Topics Added Successfully ✅", 3000);
            }
            else if (successCount===0 && failedCount>0) {
                showToast("error", "All topics already exist ❌", 3000);
            }
            else if (successCount>0 && failedCount>0) {
                showToast(
                    "warning",
                    `${failedCount} duplicate topic skipped ⚠️`,
                    3000
                );
            }
            setTopicInput("");
            setDifficulty("Easy");
            setTime("");
            
        } catch (err) {
                showToast("error", "Failed to Add Topics ❌", 3000);
            }
    };
    
    return (
        <>
            <div className="topic-wrapper">
                <form className="topic-card" onSubmit={handleSubmit}>
                    <h2>Add Topic</h2>

                    <div className="form-group">
                        <select
                            className="form-control"
                            value={classId}
                            onChange={(e) => {
                                const id = e.target.value;
                                const cls = classDetail.find(c => c._id === id);
                                setClassId(id);
                                setClassName(cls ? cls.className : "");
                                loadSubjects(id);
                            }}
                            required
                        >
                            <option value="">--- Select Class ---</option>
                            {classDetail.map(cls => (
                                <option key={cls._id} value={cls._id}>
                                    {cls.className}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <select
                            className="form-control"
                            value={subjectId}
                            onChange={(e) => {
                                const id = e.target.value;
                                const sub = subjectDetail.find(s => s._id === id);
                                setSubjectId(id);
                                setSubjectName(sub ? sub.subjectName : "");
                            }}
                            required
                        >
                            <option value="">--- Select Subject ---</option>
                            {subjectDetail.map(sub => (
                                <option key={sub._id} value={sub._id}>
                                    {sub.subjectName}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ex: Loops, Algebra, ER Diagram"
                            value={topicInput}
                            onChange={(e) => setTopicInput(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <select
                            className="form-control"
                            value={difficulty}
                            onChange={(e) => setDifficulty(e.target.value)}
                        >
                            <option value="Easy">Easy</option>
                            <option value="Medium">Medium</option>
                            <option value="Hard">Hard</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <input
                            type="number"
                            className="form-control"
                            placeholder="Time in minutes (30, 60, 90)"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="topic-btn">
                        ➕ Add Topic
                    </button>
                </form>
            </div>
        </>
    )
}

export default AddTopics;