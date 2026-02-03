import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true
    },
    studentName: String,
    sleepHours: Number,
    studyHours: Number,
    breakTime: Number,
    focusLevel: Number,
    mood: String,
    date: {type: String, required: true}
  },
  {
    timestamps: true
  }
)

// create and export model
const habitSchemaModel = mongoose.model("habit_collection", habitSchema);

export default habitSchemaModel;