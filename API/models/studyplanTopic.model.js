import mongoose from "mongoose";

const studyplanTopicSchema = new mongoose.Schema(
  {
    planId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "studyplan_collection",
      required: true
    },
    topicId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "topic_collection",
      required: true
    },
    topicName: {
      type: String,
      required: true
    },
    difficulty: String,
    estimatedTime: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

// create and export model
const studyplanTopicSchemaModel = mongoose.model("studyplanTopic_collection", studyplanTopicSchema);

export default studyplanTopicSchemaModel;