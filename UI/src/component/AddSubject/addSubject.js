import './addSubject.css';
import { useState,useEffect } from "react";
import axios from "axios";
import { apiClassUrl,apiSubjectUrl } from "../../apiURl";
import { useToast } from "../ToastComponent/toastComponent";

function AddSubject () {
    const { showToast } = useToast();
    const [classDetail, setClassDetail] = useState([]);
    const [classId, setClassId] = useState("");
    const [className, setClassName] = useState("");
    const [subjectName, setSubjectName] = useState("");

    useEffect(()=>{
        axios.get(apiClassUrl + "fetch")
        .then (res => setClassDetail(res.data))
        .catch (()=>{
            showToast("error", "Error in fetching Class List ❌", 3000);
        });
    },[showToast]);

    const handleSubmit = async(e)=>{
        e.preventDefault();

        if (!classId || !subjectName.trim()) {
            showToast("error", "All Fields are Required ❌", 3000);
            return;
        }

        const subjectArray = subjectName.split(',').map(s => s.trim()).filter(Boolean);

        try {
            const results = await Promise.allSettled(
                subjectArray.map(sub => axios.post(apiSubjectUrl+"save",{classId,className,subjectName:sub}))
            );
            const successCount = results.filter(r => r.status === "fulfilled").length;
            const failedCount = results.filter(r => r.status === "rejected").length;
            
            if (successCount > 0) {
                showToast("success", "Subject Added Successfully ✅", 3000);
                setSubjectName("");
            }

            if (failedCount>0 && successCount===0) {
                showToast("error", "All Subjects Already Exist ❌", 3000);
            }

            if (failedCount>0 && successCount>0) {
                showToast(
                    "warning",
                    `${failedCount} Duplicate Subject Skipped ⚠️`,
                    3000
                );
            }
        } catch (err) {
            showToast("error", "Failed to Add Subject ❌", 3000);
        };
    };
    
    return (
        <>
            <div className="subject-wrapper">
                <form className="subject-card" onSubmit={handleSubmit}>
                    <h2>Add Subject</h2>

                    <div className="form-group">
                        <select
                            className="form-control"
                            value={classId}
                            onChange={(e) => {
                                const selectedId = e.target.value;
                                const selectedClass = classDetail.find(cls => cls._id === selectedId);
                                setClassId(selectedId);
                                setClassName(selectedClass ? selectedClass.className : "");
                            }}
                            required>
                                
                            <option value="">--- Select Class ---</option>
                            {classDetail.map(cls => (
                                <option key={cls._id} value={cls._id}>
                                    {cls.className}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ex: Maths, Science, English"
                            value={subjectName}
                            onChange={(e) => setSubjectName(e.target.value)}
                            required/>
                    </div>

                    <button type="submit" className="subject-btn">
                        ➕ Add Subject
                    </button>
                </form>
            </div>
        </>
    )
}

export default AddSubject;