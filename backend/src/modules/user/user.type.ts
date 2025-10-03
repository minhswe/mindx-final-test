import { RoleEnum } from "@/common/enum";
import { Types } from "mongoose";

export interface IUser {
  _id: Types.ObjectId;
  name: string;
  email: string;
  phoneNumber: string;
  address: string;
  identity?: string;
  dob?: Date;
  isDeleted: boolean;
  role: RoleEnum;
}
