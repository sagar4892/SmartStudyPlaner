import './manageStudents.css';
import { useEffect,useState } from 'react';
import axios from 'axios';
import { apiUrluser } from '../../apiURl';
import { useToast } from "../ToastComponent/toastComponent";
import { FaTrash, FaCheck, FaBan } from 'react-icons/fa'; // Icons for actions

function ManageStudents(){
    const { showToast } = useToast();
    const [userDetail, setUserDetail] = useState([]);
    
    useEffect(()=>{
        const fetchStudents = async()=>{
            try {
                const res = await axios.get(apiUrluser + "fetch?role=student");
                setUserDetail(res.data);
            }
            catch (err) {
                showToast("error", "Failed to Fetch Students ❌", 3000);
            }
        };
        fetchStudents();
    }, [userDetail]);
    
    const handleChange = (action, _id) => {
        try {
            if (action=='verify') {
                axios.patch(apiUrluser + "update?_id="+_id,{status:1})

                setUserDetail(prev =>
                    prev.map(stu =>
                        stu._id === _id ? { ...stu, status: 1 } : stu
                    )
                );
                showToast("success", "Student Verified ✅", 3000);
            }
            else if (action=='block') {
                axios.patch(apiUrluser + "update?_id="+_id,{status:0})
                
                setUserDetail(prev =>
                    prev.map(stu =>
                        stu._id === _id ? { ...stu, status: 0 } : stu
                    )
                );
                showToast("success", "Student Blocked 🚫", 3000);
            }
            else {
                axios.delete(apiUrluser + "delete?_id="+_id)
            
                setUserDetail(prev =>
                    prev.filter(stu => stu._id !== _id)
                );
                showToast("success", "Student Deleted 🗑️", 3000);
            }
        } catch (err) {
            showToast("error", "Action Failed ❌", 3000);
        }
    }

    return (
        <>
            <section className="py-5 ms-content">
                <div className="container">
                    <div className="card shadow-lg">
                        <div className="card-header bg-success text-white text-center fw-bold fs-4">
                            Manage Students
                        </div>
                        <div className="card-body table-responsive">
                            <table className="table table-hover align-middle text-center custom-table">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Sr. No.</th>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Mobile</th>
                                        <th>Gender</th>
                                        <th>Address</th>
                                        <th>City</th>
                                        <th>Status</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {userDetail.length > 0 ? userDetail.map((row, index) => (
                                        <tr key={row._id}>
                                            <td>{index + 1}</td>
                                            <td>{row.name}</td>
                                            <td>{row.email}</td>
                                            <td>{row.mobile}</td>
                                            <td>{row.gender}</td>
                                            <td>{row.address}</td>
                                            <td>{row.city}</td>
                                            <td>
                                                {row.status === 1 ? (
                                                    <span className="badge bg-success">Verified</span>
                                                ) : (
                                                    <span className="badge bg-danger">Blocked</span>
                                                )}
                                            </td>
                                            <td className="d-flex justify-content-center gap-2">
                                                {row.status !== 1 && (
                                                    <button className="btn btn-sm btn-success" onClick={() => handleChange('verify', row._id)}>
                                                        <FaCheck />
                                                    </button>
                                                )}
                                                {row.status === 1 && (
                                                    <button className="btn btn-sm btn-warning" onClick={() => handleChange('block', row._id)}>
                                                        <FaBan />
                                                    </button>
                                                )}
                                                <button className="btn btn-sm btn-danger" onClick={() => handleChange('delete', row._id)}>
                                                    <FaTrash />
                                                </button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan="8" className="text-muted fw-bold">No Student Found</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default ManageStudents;