import mongoose, { Schema, Model } from "mongoose";
import { ITeacherPosition } from "./position.type";

const TeacherPositionSchema: Schema<ITeacherPosition> = new Schema(
  {
    name: { type: String, required: true },
    code: { type: String, required: true, unique: true },
    des: { type: String, required: true },
    isActive: { type: Boolean, default: true },
    isDeleted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const TeacherPositionModel: Model<ITeacherPosition> =
  mongoose.model<ITeacherPosition>("TeacherPosition", TeacherPositionSchema);
