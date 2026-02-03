import '../models/connection.js';
import feedbackSchemaModel from '../models/feedback.model.js';

// ---------- ADD FEEDBACK API ----------
export const save = async (req, res) => {
  try {
    const { name, email, mobile, message } = req.body;

    if (!name || !email || !mobile || !message) {
        return res.status(400).json({msg:"All Fields are Required"});
    }
    await feedbackSchemaModel.create({
      name,email,mobile,message
    });

    res.status(200).json({msg:"Thank You for Giving Feedback"});
  } catch (err) {
    console.log(err);
    res.status(500).json({msg:"Feedback Not Submitted"});
  }
};