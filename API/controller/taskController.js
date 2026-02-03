import '../models/connection.js';
import taskSchemaModel from '../models/task.model.js';
import taskLogSchemaModel from '../models/taskLog.model.js';

// ---------- ADD TASK API ----------
export const save = async (req, res) => {
    try {
        await taskSchemaModel.create(req.body);
        res.status(200).json({message:"Task Added Successfully"});   
    } catch (err){
        res.status(500).json({message:"Server Error"});
    }
}


// ---------- FETCHING TASK API ----------
export const fetch = async (req, res) => {
    try {
        let task = await taskSchemaModel.find(req.query);
        res.status(200).json(task);
    } catch (err){
        res.status(500).json({"msg":"server error"});
    }
}


// ---------- UPDATE STATUS API ----------
export const updateStatus = async (req, res) => {
    try {
        const { status, studentName } = req.body;
        
        const task = await taskSchemaModel.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ msg: "Task Not Found ❌" });
        }

        const oldStatus = task.status;

        await taskSchemaModel.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );

        await taskLogSchemaModel.create ({
            taskId: task._id,
            studentId: task.studentId,
            studentName: studentName,
            taskName: task.taskName,
            oldStatus,
            newStatus: status,
            changedAt: new Date()
        });

        // Get local start and end of today
        const start = new Date();
        start.setHours(0,0,0,0);
        const end = new Date();
        end.setHours(23,59,59,999);

        let logsToday = await taskLogSchemaModel.find({
            studentId: task.studentId,
            newStatus: "Completed",
            changedAt: { $gte: start, $lte: end }
        });
        
        if (status==="Completed" && logsToday.length===1) {
            return res.status(200).json({msg:"Status Updated", showHabitTracker: true});
        }
        res.status(200).json({msg:"Status Updated", showHabitTracker: false});
    } catch (err) {
        console.log(err);
        res.status(500).json({ msg: "Failed to Update Status ❌" });
    }
}


// ---------- FETCH STATUS BY CATEGORY API ----------
export const fetchByCategory = async (req, res) => {
    try {
        const { studentId, type } = req.query;
        const today = new Date().toISOString().slice(0,10);
        let condition = { studentId };
    
        // TODAY...
        if (type === "Today") {
            condition.deadline = today;
        }
        
        // PENDING...
        if (type === "Pending") {
            condition.status = { $ne:"Completed" };
        }
        
        // COMPLETED...
        if(type === "Completed"){
        condition.status = "Completed";
        }
        const tasks = await taskSchemaModel.find(condition).sort({ deadline:1 });
        res.json(tasks);
    } catch (err) {
        console.log(err);
        res.status(500).json({msg:"Error"});
    }
};