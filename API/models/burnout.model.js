import mongoose from "mongoose";

const burnoutSchema = new mongoose.Schema(
  {
    studentId: String,
    date: String,
    score: Number,
    level: {
      type: String,
      enum: ["Low","Medium","High"]
    }
  },
  {timestamps: true});

// create and export model
const burnoutSchemaModel = mongoose.model("burnout_collection", burnoutSchema);

export default burnoutSchemaModel;