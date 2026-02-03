import './burnoutHistory.css';
import axios from 'axios';
import { useState,useEffect } from 'react';
import { apiBurnoutUrl } from '../../apiURl';

function BurnoutHistory () {
    const [burnout, showBurnout] = useState([]);
    const studentId = localStorage.getItem('_id');

    const getProgress = (level) => {
        if (level === "Low") return 33;
        if (level === "Medium") return 66;
        if (level === "High") return 100;
        return 0;
    };

    useEffect(()=>{
        axios.get(apiBurnoutUrl + "/fetch-burnout-history?studentId=" + studentId)
        .then((res)=>{
           showBurnout(res.data); 
        })
    }, []);

    return(
        <>
            <section className="py-5 hh-content">
                <div className="container">
                    <div className="card shadow-lg">
                        <div className="card-header bg-success text-white text-center fw-bold fs-4">
                            Your Burnout History
                        </div>

                        <div className="card-body table-responsive">
                            <table className="table table-hover align-middle text-center custom-table">
                                <thead className="table-dark">
                                    <tr>
                                        <th>Date</th>
                                        <th>Score</th>
                                        <th>Burnout Level</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {burnout.length > 0 ? (
                                        burnout.map((row, index) => (
                                            <tr key={index}>
                                                <td>{new Date(row.date).toLocaleDateString('en-GB').replaceAll('/', '-')}</td>
                                                <td>{row.score}</td>
                                                <td><div className="fw-bold mb-1">{row.level}</div>
                                                    <div className="progress" style={{ height: "6px" }}>
                                                        <div
                                                            className={`progress-bar ${
                                                            row.level === "Low"
                                                                ? "bg-success"
                                                                : row.level === "Medium"
                                                                ? "bg-warning"
                                                                : "bg-danger"
                                                            }`}
                                                            style={{ width: `${getProgress(row.level)}%` }}>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-muted fw-bold">
                                                No Burnout History Found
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

export default BurnoutHistory;