import './timetable.css';
import { useEffect, useState } from "react";
import axios from "axios";
import { apiTimeTableUrl } from "../../apiURl";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function TimeTable() {
    const [rows, setRows] = useState([]);
    const studentId = localStorage.getItem("_id");

    useEffect(() => {
        axios.get(apiTimeTableUrl + "/fetch?studentId=" + studentId)
          .then(res => setRows(res.data));
      }, [studentId]);

      const grouped = rows.reduce((acc, r) => {
        acc[r.date] = acc[r.date] || [];
        acc[r.date].push(r);
        return acc;
      }, {});

      const downloadPDF = () => {
        const doc = new jsPDF();
        doc.setFontSize(16);
        doc.text("Smart Study Timetable", 14, 15);
      
        const tableColumn = [
          "Date",
          "Subject",
          "Topic",
          "Start Time",
          "End Time",
          "Difficulty"
        ];
        const tableRows = [];
      
        rows.forEach(r => {
          tableRows.push([
            r.date,
            r.subjectName,
            r.topicName,
            r.startTime,
            r.endTime,
            r.difficulty
          ]);
        });
        autoTable(doc, {
          head: [tableColumn],
          body: tableRows,
          startY: 25,
        });
        doc.save("My_Timetable.pdf");
      };

  return (
      <>
        <section className="section-padding section-bg" id="section_2">
          <div className="container">
            <div class="row">
              <div className="col-lg-12 col-12">
                <div className="custom-text-box">
                  <section className="container py-5">
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h3 className="fw-bold timetable-title"> My Smart Timetable</h3>

                      {/* PDF Download */}
                      <button className="btn btn-danger" onClick={downloadPDF}>
                        ⬇ Download PDF
                      </button>
                    </div>

                    {Object.keys(grouped).length === 0 && (
                      <div className="alert alert-warning">
                        No timetable generated yet.
                      </div>
                    )}

                    {Object.keys(grouped).map(date => (
                      <div key={date} className="card shadow mb-4">
                        <div className="card-header bg-primary text-white fw-bold">
                          {date}
                        </div>

                        <div className="card-body">
                          {grouped[date].map((t, index) => (
                            <div
                              key={index}
                              className="d-flex justify-content-between align-items-center border-bottom py-2">
                              <div>
                                <h6 className="mb-1">
                                  {t.subjectName} → {t.topicName}
                                </h6>
                                <small className="text-muted">
                                  {t.startTime} - {t.endTime}
                                </small>
                              </div>

                              <span
                                className={
                                  "badge " +
                                  (t.difficulty === "Hard"
                                    ? "bg-danger"
                                    : t.difficulty === "Medium"
                                    ? "bg-warning text-dark"
                                    : "bg-success")
                                }>
                                {t.difficulty}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </section>
                </div>
              </div>
            </div>
          </div>
        </section>      
      </>
    )
}

export default TimeTable;