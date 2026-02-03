import '../models/connection.js';
import classSchemaModel from '../models/class.model.js';

// ---------- ADD CLASS API ----------
export const save = async (req, res) => {
  try {
    await classSchemaModel.create(req.body);

    res.status(200).json({msg:"Class Saved Successfully"});
  } catch (err) {
    res.status(500).json({msg:"Class not Saved Successfully"});
  }
};

// ---------- FETCHING CLASS API ----------
export const fetch = async (req, res) => {
  try {
    let condition = req.query;
    let classList = await classSchemaModel.find(condition); 
    
    if (classList.length>0) {
        res.status(200).json(classList);
    }
    else {
        res.status(404).json({msg:"No Class Found"});
    }
  } catch (err) {
    res.status(500).json({msg:"Error in Fetching Class List"});
  }
};