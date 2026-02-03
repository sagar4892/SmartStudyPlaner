import '../models/connection.js';
import habitSchemaModel from '../models/habit.model.js';
import burnoutSchemaModel from '../models/burnout.model.js';

// ---------- SAVE BURNOUT API ----------
export const save = async (req, res) => {
  try {
    const studentId = req.body.studentId;
    const today = new Date().toISOString().slice(0,10);

    // FIND TODAY HABIT...
    let habit = await habitSchemaModel.find({studentId, date:today}).sort({updateAt:-1}).limit(1);
    habit = habit[0];
    
    if (!habit) {
      return res.status(404).json({score:0,level:"Low",msg:"Today Habit Not Found"});
    }

    // RULES TO CALCULATE THE BURNOUT...
    let score = 0;
    let level = "Low";
    if (habit.sleepHours < 6) score += 3;
    if (habit.studyHours > 6) score += 3;
    if (habit.focusLevel < 5) score += 4;

    // CALCULATE BURNOUT...
    if (score >= 7) level = "High";
    else if (score >= 4) level = "Medium";
    
    await burnoutSchemaModel.findOneAndUpdate(
      {studentId, date:today},
      {score, level},
      {upsert:true,new:true}
    );
    res.status(200).json({score, level});
  } catch (err) {
    console.log(err);
    res.status(500).json({msg:"Error Calculating Burnout"});
  }
};


// --------------- FETCH BURNOUT-HOSTORY API ---------------
export const burnoutHistory = async (req, res)=>{
    try {
        const { studentId } = req.query;
        let burnoutDetails = await burnoutSchemaModel.find({studentId}).sort({date:-1});

        res.status(200).json(burnoutDetails);
    } catch (err) {
        res.status(500).json("Server Error");
    }
};


// --------------- BURNOUT ANALYTICS API ---------------
export const burnoutAnalytics = async (req, res) => {
    try {
      const { studentId } = req.query;
      const burnouts = await burnoutSchemaModel.find({ studentId }).sort({date:1});
      if (burnouts.length === 0) {
        return res.json({
          avgLevel: 0,
          avgLabel: "Low",
          graphData: []
        });
      }
  
      // LEVEL NUMBER MAPING...
      const levelMap = {Low:1, Medium:2, High:3};
      let totalLevel = 0;
  
      const graphData = burnouts.map(b => {
        const numericLevel = levelMap[b.level] || 0;
        totalLevel += numericLevel;

        return {
          date: b.date,
          level: numericLevel,
          label: b.level
        };
      });
  
      const avg = totalLevel / burnouts.length;
      res.json({
        avgLevel: avg.toFixed(1),
        avgLabel:
          avg >= 2.5 ? "High" : avg >= 1.5 ? "Medium" : "Low",
        graphData
      });
  
    } catch (err) {
      console.log(err);
      res.status(500).json({ msg: "Error Generating Analytics" });
    }
  };