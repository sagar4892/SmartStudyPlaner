import mongoose from "mongoose";

// ✅ Capitalize Helper...
const capitalizeFirst = (val) => {
  if (!val) return val;
  val = val.toLowerCase().trim();
  return val.charAt(0).toUpperCase() + val.slice(1);
};

const topicSchema = new mongoose.Schema(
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
    className: {
      type: String,
      required: true,
      required: true,
      trim: true
    },
    subjectName: {
      type: String,
      required: true,
      required: true,
      trim: true
    },
    topicName: {
      type: String,
      required: [true, "Enter Your Topics"],
      trim: true,
      set: capitalizeFirst
    },
    difficulty: {
      type: String,
      enum: ["Easy","Medium","Hard"],
      required: true
    },
    estimatedTime: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true // createdAt / updatedAt auto create
  }
);

// ✅ COMPOUND UNIQUE INDEX (REAL DUPLICATE PREVENTION)...
topicSchema.index (
  { classId: 1, subjectId: 1, topicName: 1 },
  { unique: true }
);

// create and export model
const topicSchemaModel = mongoose.model("topic_collection", topicSchema);

export default topicSchemaModel;