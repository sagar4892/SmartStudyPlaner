import mongoose from "mongoose";

// ✅ Capitalize Helper...
const capitalizeFirst = (val) => {
  if (!val) return val;
  val = val.toLowerCase().trim();
  return val.charAt(0).toUpperCase() + val.slice(1);
};

const subjectSchema = new mongoose.Schema(
  {
    classId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "class_collection",
      required: true
    },
    className: {
      type: String,
      required: true
    },
    subjectName: {
      type: String,
      required: [true, "Enter Your Subject"],
      trim: true,
      set: capitalizeFirst
    }
  },
  {
    timestamps: true // createdAt / updatedAt auto create
  }
);

// ✅ COMPOUND UNIQUE INDEX (REAL DUPLICATE PREVENTION)...
subjectSchema.index (
  { classId: 1, subjectName: 1 },
  { unique: true }
);

// create and export model
const subjectSchemaModel = mongoose.model("subject_collection", subjectSchema);

export default subjectSchemaModel;
