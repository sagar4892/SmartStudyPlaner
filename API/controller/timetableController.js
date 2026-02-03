import '../models/connection.js';
import studyplanSchemaModel from '../models/studyplan.model.js';
import studyplanTopicSchemaModel from '../models/studyplanTopic.model.js';
import topicSchemaModel from '../models/topic.model.js';
import subjectSchemaModel from '../models/subject.model.js';
import taskSchemaModel from '../models/task.model.js';
import burnoutSchemaModel from '../models/burnout.model.js';
import timetableSchemaModel from '../models/timetable.model.js';

// ---------- GENERATE TIMETABLE API ----------
export const generateTimetable = async (req, res) => {
    try {
      //   console.log("GENERATE HIT");
        const { studentId } = req.body;
        //console.log(req.body);
        if (!studentId) {
            return res.status(400).json({masg:"Student ID is Missing"});
        }
        // Remove old timetable (always regenerate)
        await timetableSchemaModel.deleteMany({ studentId });

        // STUDY PLAN:
        const plan = await studyplanSchemaModel.findOne({studentId}).sort({createdAt:-1});
        //console.log(plan);  
        if (!plan) {
            return res.status(404).json({msg: "Study Plan Not Found"});
        }

        let usableMinutes = plan.studyHours * 60;
        //console.log(usableMinutes);
        // BURNOUT ADJUSTMENT:
        const today = new Date().toISOString().slice(0, 10);
        //console.log(today);
        const burnout = await burnoutSchemaModel.findOne({ studentId, date:today });
       // console.log(burnout);
        if (burnout) {
            if (burnout.level === "High") usableMinutes *= 0.5;
            else if (burnout.level === "Medium") usableMinutes *= 0.7;
        }

        // FETCH PLAN TOPICS:
        const planTopics = await studyplanTopicSchemaModel.find({planId: plan._id});
        //console.log(planTopics);
        if (planTopics.length === 0) {
            return res.status(404).json({msg: "No Plan Topics Found"});
        }

        // PRIORITY:
        const priority = { Hard: 1, Medium: 2, Easy: 3 };
        planTopics.sort(
            (a, b) => priority[a.difficulty] - priority[b.difficulty]
        );

        let currentDate = new Date();
        let remainingMinutes = usableMinutes;
        let startHour = 9;
        let startMinute = 0;

        for (let pt of planTopics) {
            console.log(pt.topicId,typeof pt.topicId);
            // Only Pending Tasks:
            // const pending = await taskSchemaModel.findOne({
            //     topicId: pt.topicId,
            //     status: { $in: ["To-Do", "In-Progress"] }
            // });
            // console.log(pending);
            // if (!pending) continue;

            const topic = await topicSchemaModel.findById(pt.topicId);
            //console.log(topic);
            if (!topic) continue;

            const subject = await subjectSchemaModel.findById(topic.subjectId);
            //console.log(subject)
            if (!subject) continue;

            let topicMinutes = pt.estimatedTime;

            while (topicMinutes > 0) {
                if (remainingMinutes <= 0) {
                    currentDate.setDate(currentDate.getDate() + 1);
                    remainingMinutes = usableMinutes;
                    startHour = 9;
                    startMinute = 0;
                }

                const block = Math.min (
                    topicMinutes,
                    remainingMinutes,
                    60
                );

                const startTime = `${String(startHour).padStart(2, "0")}:${String(startMinute).padStart(2, "0")}`;

                startMinute += block;
                if (startMinute >= 60) {
                    startHour++;
                    startMinute = 0;
                }

                const endTime = `${String(startHour).padStart(2, "0")}:${String(startMinute).padStart(2, "0")}`;

                const row = {
                    studentId,
                    date: currentDate.toISOString().slice(0, 10),
                    subjectName: subject.subjectName,
                    topicName: topic.topicName,
                    difficulty: pt.difficulty,
                    startTime,
                    endTime,
                    minutes: block
                };
                console.log("Row",row);
                await timetableSchemaModel.create(row);
                topicMinutes -= block;
                remainingMinutes -= block;
            }
        }
        res.json({msg: "Smart Timetable Generated Successfully"});
    } catch (err) {
        console.log("TIMETABLE ERROR:", err);
        res.status(500).json({msg: "Error Generating Timetable"});
    }
}


// ---------- FETCHING TIMETABLE API ----------
export const fetchTimetable = async (req, res) => {
    try {
        const { studentId } = req.query;
        const rows = await timetableSchemaModel.find({studentId}).sort({date:1, startTime:1});
        res.json(rows);
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Error Fetching Timetable" });
    }
}