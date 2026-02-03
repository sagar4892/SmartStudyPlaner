import './burnoutAnalytics.css';
import { useEffect, useState } from "react";
import axios from "axios";
import { apiBurnoutUrl } from "../../apiURl";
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

function BurnoutAnalytics() {
    const [data, setData] = useState(null);
    const studentId = localStorage.getItem("_id");

    useEffect(() => {
        axios.get(apiBurnoutUrl + "/burnout-analytics?studentId=" + studentId)
        .then(res => setData(res.data))
        .catch ((err)=>{console.log(err)});
    }, [studentId]);

    if (!data) return <h3 className="text-center mt-5">Loading Analytics...</h3>;

return (
    <>
        <section className="section-padding section-bg" id="section_2">
            <div className="container">
                {/* <div className="row">
                    <div className="col-lg-12 col-12">
                        <div className="custom-text-box">
                            <section className="container py-5"> */}
                                <h3 className="habit-analytics-title mb-4">
                                    📊 Burnout Analytics Dashboard
                                </h3>
                                <div className="row mb-4">
                                    <div className="col-md-4">
                                        <div className="card p-3 shadow text-center">
                                            <h5>Average Level</h5>
                                            <h2>{data.avgLabel}</h2>
                                        </div>
                                    </div>
                                </div>

                                {data.avgLabel === "High" && (
                                    <div className="burnout-alert mt-4 shadow">
                                        <h5>⚠ High Burnout Detected</h5>
                                        <p>You are experiencing high burnout. Take proper rest, reduce workload, and focus on recovery.</p>
                                    </div>
                                )}
                                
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
                                        <YAxis 
                                            ticks={[1,2,3]}
                                            tickFormatter={(v)=>
                                                v===1 ? "Low" : v===2 ? "Medium" : "High"
                                            }
                                        />
                                        <Tooltip 
                                            formatter={(value, name, props)=>{
                                                return [props.payload.label, "Burnout Level"];
                                            }}
                                        />
                                        <Legend />

                                        <Line 
                                            type="monotone"
                                            dataKey="level"
                                            stroke="#04a341"
                                            strokeWidth={2}
                                            dot={{r:4}}
                                            activeDot={{r:6}}    
                                        />

                                        </LineChart>
                                    </ResponsiveContainer>
                                </div>
                            {/* </section>
                        </div>
                    </div>
                </div> */}
            </div>
        </section>  
    </>
    )
}

export default BurnoutAnalytics;