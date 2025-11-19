import mongoose from "mongoose";

const workSchema = new mongoose.Schema(
  {
    company: { type: String, required: true },
    position: { type: String, required: true },
    startYear: { type: Number, required: true },
    endYear: { type: Number },
    description: { type: String }
  },
  { timestamps: true }
);

export default mongoose.model("WorkExperience", workSchema);
