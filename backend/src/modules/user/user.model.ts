import mongoose, { Schema, Document, Model } from "mongoose";

import { RoleEnum } from "@/common/enum";

import { IUser } from "./user.type";

const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phoneNumber: { type: String, required: true },
    address: { type: String, required: true },
    identity: { type: String, required: false },
    dob: { type: Date, required: false },
    isDeleted: { type: Boolean, default: false },
    role: {
      type: String,
      enum: Object.values(RoleEnum),
    },
  },
  { timestamps: true }
);
export const UserModel: Model<IUser> = mongoose.model<IUser>(
  "User",
  UserSchema
);
