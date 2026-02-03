import './habitHistory.css';
import axios from 'axios';
import { useState,useEffect } from 'react';
import { apiHabitUrl } from '../../apiURl';

function HabitHistory () {
    const [habit, showHabit] = useState([]);
    const [msg, setMsg]= useState();
    const studentId= localStorage.getItem('_id');

    useEffect(()=>{
        axios.get(apiHabitUrl + "/fetch-history?studentId=" + studentId)
        .then((res)=>{
            const sortHabit = res.data.sort((a,b)=>new Date(b.date)-new Date(a.date));
           showHabit(res.data); 
        })
    },[]);

    return(
        <>
            <section className="py-5 hh-content">
                <div className="container">
                    <div className="card shadow-lg">
                        <div className="card-header bg-success text-white text-center fw-bold fs-4">
                            Your Habit History
                        </div>

                        <div className="card-body table-responsive">
                            <table className="table table-hover align-middle text-center custom-table">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Date</th>
                                        <th>Sleep Hours</th>
                                        <th>Study Hours</th>
                                        <th>Break Time</th>
                                        <th>Focus Level</th>
                                        <th>Mood</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {habit.length > 0 ? (
                                        habit.map((row, index) => (
                                            <tr key={index}>
                                                <td>{new Date(row.date).toLocaleDateString('en-GB').replaceAll('/', '-')}</td>
                                                <td>{row.sleepHours}hrs</td>
                                                <td>{row.studyHours}hrs</td>
                                                <td>{row.breakTime}min</td>
                                                <td>{row.focusLevel}/10</td>
                                                <td>{row.mood}</td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-muted fw-bold">
                                                No Habit History Found
                                            </td>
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

export default HabitHistory;