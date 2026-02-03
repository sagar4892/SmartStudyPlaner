import '../models/connection.js';
import studyplanSchemaModel from '../models/studyplan.model.js';
import studyplanTopicSchemaModel from '../models/studyplanTopic.model.js';
import topicSchemaModel from '../models/topic.model.js';

// ---------- ADD TOPIC API ----------
export const save = async (req, res) => {
  try {
    const { 
        studentId,
        classId,
        subjectId,
        topics,
        className,
        subjectName,
        studyHours,
        examDate
    } = req.body;

    // ✅ Safety Check...
    if (
        !studentId||!classId||!subjectId||
        !className||!subjectName||!topics||topics.length===0||
        studyHours===undefined||studyHours<=0||!examDate) {
        return res.status(400).json({ success: false, msg: "All Fields are Required ❌" });
    }

    // ✅ MULTIPLE INSERTS
    const plan = await studyplanSchemaModel.create({
      studentId,classId,subjectId,
      className:className.trim(),
      subjectName:subjectName.trim(),
      studyHours,examDate
    });
    for (const topicId of topics) {
      const topic = await topicSchemaModel.findById(topicId);  
      
      if (!topic) {
        await studyplanSchemaModel.findByIdAndDelete(plan._id);
        return res.status(400).json({msg:"Invalid Topic id:" + topicId});
      }

      await studyplanTopicSchemaModel.create({
        planId: plan._id,
        topicId: topic._id,
        topicName: topic.topicName,
        difficulty: topic.difficulty,
        estimatedTime: topic.estimatedTime
      });
    }
    res.status(200).json({msg:"Study Plan Created"});
  } catch (err) {
    res.status(500).json({msg:"Failed to Create Study Plan"});
  }
};

// ---------- FETCHING PLANS API ----------
export const fetchPlan = async (req, res) => {
  try {
    const plan = await studyplanSchemaModel.find(req.query); 
    
    if (plan.length>0) {
        res.status(200).json(plan);
    }
    else {
        res.status(404).json({msg:"No Plans Found"});
    }
  } catch (err) {
    res.status(500).json({msg:"Error in Fetching Plans"});
  }
};

// ---------- FETCHING PLAN-TOPICS API ----------
export const fetchPlanTopics = async (req,res)=>{
  try {
    const { planId } = req.query;
    const rows = await studyplanTopicSchemaModel.find({planId});
    const final = rows.map(r => ({
      _id: r._id,
      topicId: r.topicId,
      topicName: r.topicName,
      difficulty: r.difficulty,
      estimatedTime: r.estimatedTime
    }));
    res.status(200).json(final);
  } catch (err) {
    res.status(500).json({msg:"Error in Loading Topics"});
  }
};