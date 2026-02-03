import '../models/connection.js';
import habitSchemaModel from '../models/habit.model.js';

// --------------- ADD HABIT API ---------------
export const addHabit = async (req, res) =>{
    try {
        const {
            studentId,studentName,
            sleepHours,studyHours,breakTime,
            focusLevel,mood,date    
        } =  req.body;
        
        const payload = {
            studentId, studentName,
            sleepHours,studyHours,breakTime,
            focusLevel,mood,date
        };
        await habitSchemaModel.create(payload);

        return res.status(200).json({msg:"Habit Saved Successfully"});
    } catch (err) {
        return res.status(500).json({msg:"Server Error"});
    }
}


// --------------- FETCH TODAY-HABIT API ---------------
export const getTodayHabit = async (req, res) =>{
    try {
        const { studentId } = req.params;
        const today = new Date().toISOString().slice(0, 10);

        let habit = await habitSchemaModel.findOne({
          studentId,
          date: today
        }).sort({updatedAt:-1});

        if (!habit) {
            return res.status(404).json({msg: "Today's Habit Not Found"});    
        }
        res.status(200).json(habit);
    } catch {
        res.status(500).json("Server Error");
    }
}


// --------------- EDIT HABIT API ---------------
export const editHabit = async (req, res) => {
  try {
    const { studentId } = req.query;
    const { sleepHours, studyHours, breakTime, focusLevel, mood } = req.body;
    const today = new Date().toISOString().slice(0, 10);

    const result = await habitSchemaModel.updateOne(
      { studentId,date:today },
      { $set: { sleepHours, studyHours, breakTime, focusLevel, mood } }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        msg: "Data Not Found"
      });
    }

    return res.status(200).json({
      msg: "Habit Updated Successfully"
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({
      msg: "Server Error",
      error: err.message
    });
  }
};


// --------------- FETCH HABIT-HOSTORY API ---------------
export const habitHistory = async (req, res)=>{
    try {
        const { studentId } = req.query;
        let habitDetails = await habitSchemaModel.find({studentId}).sort({date:-1});

        res.status(200).json(habitDetails);
    } catch (err) {
        res.status(500).json("Server Error");
    }
}


// --------------- HABIT ANALYTICS API ---------------
export const habitAnalytics = async (req, res) => {
    try {
      const { studentId } = req.query;
      const habits = await habitSchemaModel.find({ studentId });
      if (habits.length === 0) {
        return res.json({
          avgSleep: 0,
          avgStudy: 0,
          avgFocus: 0,
          moodStats: {},
          graphData: []
        });
      }
  
      let totalSleep = 0;
      let totalStudy = 0;
      let totalFocus = 0;
  
      const moodStats = {};
  
      habits.forEach(h => {
        totalSleep += Number(h.sleepHours);
        totalStudy += Number(h.studyHours);
        totalFocus += Number(h.focusLevel);
  
        moodStats[h.mood] = (moodStats[h.mood] || 0) + 1;
      });
  
      const graphData = habits.map(h => ({
        date: h.date,
        sleep: h.sleepHours,
        study: h.studyHours,
        focus: h.focusLevel
      }));
  
      res.json({
        avgSleep: (totalSleep / habits.length).toFixed(1),
        avgStudy: (totalStudy / habits.length).toFixed(1),
        avgFocus: (totalFocus / habits.length).toFixed(1),
        moodStats,
        graphData
      });
  
    } catch (err) {
      console.log(err);
      res.status(500).json({ msg: "Error Generating Analytics" });
    }
  };