import mongoose from "mongoose";

const taskSchema = new mongoose.Schema (
  {
    planId: mongoose.Schema.Types.ObjectId,
    topicId: mongoose.Schema.Types.ObjectId,
    studentId: {
        type: String,
        required: true
    },
    taskName: {
        type: String,
        required: true
    },
    priority: String,
    deadline: Date,
    status: {
        type:String,
        default:"To-Do"
    },
    changedAt: {
      type: Date,
      default: Date.now // 🔥 HABIT LOGIC ISI PE CHALEGI
    }
  },
  {
    timestamps: true
  }
);

const taskSchemaModel = mongoose.model("task_collection", taskSchema);

export default taskSchemaModel;
