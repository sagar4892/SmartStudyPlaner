import mongoose from "mongoose";

const classSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: [true, "Enter Your Class"],
      unique: true,
      trim: true,
    },
  },
  {
    timestamps: true
  }
)

// create and export model
const classSchemaModel = mongoose.model("class_collection", classSchema);

export default classSchemaModel;