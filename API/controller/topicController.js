import '../models/connection.js';
import topicSchemaModel from '../models/topic.model.js';

// ---------- ADD TOPIC API ----------
export const save = async (req, res) => {
  try {
    const { classId, subjectId,className, subjectName, topicName, difficulty, estimatedTime } = req.body;

    // ✅ Safety Check...
    if (!classId || !subjectId || !className || !subjectName || !topicName || !difficulty || !estimatedTime) {
      return res.status(400).json({ success: false, msg: "All Fields are Required ❌" });
    }

    // ✅ Single Insert (frontend handles multiple topics)...
    const doc = await topicSchemaModel.create({
      classId: classId,
      subjectId: subjectId,
      className: className.trim().toLowerCase(),
      subjectName: subjectName.trim().toLowerCase(),
      topicName: topicName.trim(),
      difficulty: difficulty,
      estimatedTime: Number(estimatedTime)
    });
    res.status(200).json({msg:"Topics Added"});
  } catch (err) {
    // ✅ Duplicate Key Error (compound index: classId+subjectId+topicName)
    if (err.code === 11000) {
      return res.status(409).json({ success: false, msg: "Topic Already Exists ❌" });
    }
    res.status(500).json({msg:"Fail to Add Topics"});
  }
};

// ---------- FETCHING TOPICS API ----------
export const fetch = async (req, res) => {
  try {
    let topicDetail = await topicSchemaModel.find(req.query);
    if (topicDetail.length > 0) {
      return res.status(200).json(topicDetail);
    }
    else {
      return res.status(404).json({msg:"No Topics Found"});
    }
  } catch (err) {
    res.status(500).json({msg:"Error in Fetching Topics List"});
  }
};