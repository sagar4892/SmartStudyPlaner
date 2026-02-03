import mongoose from "mongoose";

const taskLogSchema = new mongoose.Schema (
  {
    taskId: mongoose.Schema.Types.ObjectId,
    studentId: {
        type: String,
        required: true
    },
    studentName: String,
    taskName: String,
    oldStatus: String,
    newStatus: String,
    changedAt: {
        type: Date,
        default: Date.now
    }
  },
  {
    timestamps: true
  }
);

const taskLogSchemaModel = mongoose.model("taskLog_collection", taskLogSchema);

export default taskLogSchemaModel;