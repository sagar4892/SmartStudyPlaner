import './habitAnalytics.css';
import { useEffect, useState } from "react";
import axios from "axios";
import { apiHabitUrl } from "../../apiURl";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    Legend,
    ResponsiveContainer
} from "recharts";

function HabitAnalytics() {
    const [data, setData] = useState(null);
    const studentId = localStorage.getItem("_id");

    useEffect(() => {
        axios.get(apiHabitUrl + "/habit-analytics?studentId=" + studentId)
        .then(res => setData(res.data))
        .catch ((err)=>{console.log(err)});
    }, [studentId]);

    if (!data) return <h3 className="text-center mt-5">Loading Analytics...</h3>;

return (
    <>
        <section className="section-padding section-bg" id="section_2">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12 col-12">
                        <div className="custom-text-box">
                            <section className="container py-5">
                                <h3 className="habit-analytics-title mb-4">
                                📊 Habit Analytics Dashboard
                                </h3>
                                <div className="row mb-4">
                                    <div className="col-md-4">
                                        <div className="card p-3 shadow text-center">
                                            <h5>Average Sleep</h5>
                                            <h2>{data.avgSleep} hrs</h2>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="card p-3 shadow text-center">
                                            <h5>Average Study</h5>
                                            <h2>{data.avgStudy} hrs</h2>
                                        </div>
                                    </div>
                                    <div className="col-md-4">
                                        <div className="card p-3 shadow text-center">
                                            <h5>Average Focus</h5>
                                            <h2>{data.avgFocus} / 10</h2>
                                        </div>
                                    </div>
                                </div>
                                <div className="card p-4 shadow mb-4">
                                    <h5 className="mb-3">Mood Distribution</h5>
                                    {Object.keys(data.moodStats).map(mood => (
                                        <div key={mood}>
                                        {mood} : {data.moodStats[mood]}
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 shadow section_1">
                                    <h5 className="mb-3">Trend Graph</h5>
                                    <ResponsiveContainer width="100%" height={300}>
                                        <LineChart data={data.graphData}>

                                        <CartesianGrid strokeDasharray="3 3" />

                                        <XAxis
                                            dataKey="date"
                                            tickFormatter={(d) =>
                                                new Date(d).toLocaleDateString('en-GB').replaceAll('/', '-')
                                            }
                                        />
                                        <YAxis />
                                        <Tooltip />
                                        <Legend />

                                        <Line type="monotone" dataKey="sleep" stroke="#433ae3" />
                                        <Line type="monotone" dataKey="study" stroke="#04a341" />
                                        <Line type="monotone" dataKey="focus" stroke="#ff7300" />

                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </section>  
    </>
    )
}

export default HabitAnalytics;