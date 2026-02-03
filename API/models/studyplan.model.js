import mongoose from "mongoose";

const studyplanSchema = new mongoose.Schema(
  {
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "class_collection",
      required: true
    },
    subjectId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "subject_collection",
      required: true
    },
    studentId: {
      type: String,
      required: true
    },
    className: {
      type: String,
      required: true
    },
    subjectName: {
      type: String,
      required: true
    },
    studyHours: {
      type: Number,
      required: true
    },
    examDate: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// create and export model
const studyplanSchemaModel = mongoose.model("studyplan_collection", studyplanSchema);

export default studyplanSchemaModel;