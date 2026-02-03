import mongoose from "mongoose";

const timetableSchema = new mongoose.Schema(
  {
    studentId: {
      type: String,
      required: true
    },
    date: {
      type: String,
      required: true
    },
    subjectName: {
      type: String,
      required: true
    },
    topicName: {
      type: String,
      required: true
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true
    },
    startTime: String,   // "09:00"
    endTime: String,     // "10:30"
    minutes: Number
  },
  { timestamps: true }
);

const timetableSchemaModel = mongoose.model("timetable_collections", timetableSchema);

export default timetableSchemaModel;