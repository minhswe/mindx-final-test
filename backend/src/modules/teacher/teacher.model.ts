import mongoose, { Schema, Model } from "mongoose";
import { ITeacher, IDegree } from "./teacher.type";
import { DegreeTypeEnum } from "@/common/enum";

const DegreeSchema: Schema<IDegree> = new Schema({
  type: {
    type: String,
    enum: Object.values(DegreeTypeEnum),
    required: true,
  },
  school: {
    type: String,
    required: true,
    trim: true,
  },
  major: {
    type: String,
    required: true,
    trim: true,
  },
  year: {
    type: Number,
    required: true,
  },
  isGraduated: {
    type: Boolean,
    required: true,
  },
});

const TeacherSchema: Schema<ITeacher> = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
    code: { type: String, required: true, unique: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    teacherPositions: [{ type: Schema.Types.ObjectId, ref: "TeacherPosition" }],
    degrees: [DegreeSchema],
  },
  { timestamps: true }
);

export const TeacherModel: Model<ITeacher> = mongoose.model<ITeacher>(
  "Teacher",
  TeacherSchema
);
