import '../models/connection.js';
import subjectSchemaModel from '../models/subject.model.js';

// ---------- ADD SUBJECT API ----------
export const save = async (req, res) => {
  try {
    const { classId, className, subjectName } = req.body;

    // Safety Check...
    if (!classId || !className || !subjectName) {
      return res.status(400).json({success:false, msg:"Class and Subject are Required ❌"});
    }

    // Single Insert (frontend handles bulk)...
    const doc = await subjectSchemaModel.create({
      classId: classId,
      className: className.trim().toLowerCase(),
      subjectName: subjectName.trim().toLowerCase()
    });
    res.status(200).json({success:true, msg:"Subject Added ✅", data:doc});
  } catch (err) {
    // ✅ Duplicate Key Error (from unique index)...
    if (err.code === 11000) {
      return res.status(409).json({success:false,msg:"Subject Already Exists ❌"});
    }
    res.status(500).json({success:false,msg:"Fail to Add Subject"});
  }
};

// ---------- FETCHING SUBJECTS API ----------
export const fetch = async (req, res) => {
  try {
    let subjectList = await subjectSchemaModel.find(req.query); 
    
    if (subjectList.length > 0) {
        res.status(200).json(subjectList);
    }
    else {
        res.status(404).json({msg:"No Subject Found"});
    }
  } catch (err) {
    res.status(500).json({msg:"Error in Fetching Subject List"});
  }
};