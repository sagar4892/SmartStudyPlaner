import '../models/connection.js';
import taskSchemaModel from '../models/task.model.js';
import burnoutSchemaModel from '../models/burnout.model.js';
import habitSchemaModel from '../models/habit.model.js';

// ---------- FETCH DASHBOARD API ----------
export const getDashboardData = async (req,res) => {
    try {
        const { studentId } = req.query;
        const today = new Date().toISOString().slice(0,10);

        // ---------- TASK PROGRESS ----------
        const totalTasks = await taskSchemaModel.countDocuments({studentId});
        const completedTasks = await taskSchemaModel.countDocuments({studentId, status:"Completed"});
        const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks)*100);

        // ---------- BURNOUT ----------
        const burnouts = await burnoutSchemaModel.find({studentId});

        let avgScore = 0;
        let overallLevel = "Low";
        let todayLevel = "NA";

        if (burnouts.length > 0) {
            burnouts.forEach(b => {
                avgScore += b.score;

                if (b.date === today) {
                    todayLevel = b.level;
                }
            });
            avgScore = avgScore / burnouts.length;

            if (avgScore >= 7) overallLevel = "High";
            else if (avgScore >= 4) overallLevel = "Medium";
        }

        // ---------- TODAY HABIT ----------
        const todayHabit = await habitSchemaModel.findOne({studentId, date:today});

        // ---------- RESPONSE ----------
        res.json({
            tasks: {
                total: totalTasks,
                completed: completedTasks,
                progress
            },
            burnout: {
                today: todayLevel,
                overall: overallLevel,
                avgScore: Number(avgScore.toFixed(1))
            },
            habitFilled: todayHabit ? true : false
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({msg:"Student Dashboard Error"});
    }
}