import { Types } from "mongoose";
import { PositionCodeEnum, PositionDesEnum } from "@/common/enum";

export interface ITeacherPosition {
  _id: Types.ObjectId;
  name: string;
  code: PositionCodeEnum;
  des: PositionDesEnum;
  isActive: boolean;
  isDeleted: boolean;
}
