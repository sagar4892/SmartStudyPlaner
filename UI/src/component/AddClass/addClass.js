import './addClass.css';
import { useState } from "react";
import axios from "axios";
import { apiClassUrl } from "../../apiURl";
import { useToast } from "../ToastComponent/toastComponent";

function AddClass () {
    const [className, setClassName] = useState("");
    const { showToast } = useToast();

    const handleSubmit = async(e) => {
        e.preventDefault();

        if (!className.trim()) {
            showToast("error", "Class / Semester is required ❌", 3000);
            return;
        }

        const classArray = className.split(',').map(c => c.trim()).filter(c => c!=="");

        try {
            for (let cls of classArray) {
                await axios.post(apiClassUrl + "save", {className:cls});
            }
            showToast("success", "Class Added Successfully ✅", 3000);
            setClassName("");
        } catch (err) {
            showToast("error", "Failed to add class ❌", 3000);
        }
    };
    
    return (
        <>
            <div className="class-wrapper">
                <form className="class-card" onSubmit={handleSubmit}>
                    <h2>Add Class / Semester</h2>

                    <div className="form-group">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Ex: 10th / 12th / BCA / MCA"
                            value={className}
                            onChange={(e) => setClassName(e.target.value)}
                            required/>
                    </div>

                    <button type="submit" className="class-btn">
                        ➕ Add Class
                    </button>
                </form>
            </div>
        </>
    )
}

export default AddClass;