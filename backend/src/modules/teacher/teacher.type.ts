import { Document, Types } from "mongoose";
import { DegreeTypeEnum } from "@/common/enum";

export interface IDegree {
  type: DegreeTypeEnum;
  school: string;
  major: string;
  year: number;
  isGraduated: boolean;
}

// Interface cho Teacher document
export interface ITeacher extends Document {
  _id: Types.ObjectId;
  userId: Types.ObjectId;
  isActive: boolean;
  isDeleted: boolean;
  code: string;
  startDate: Date;
  endDate?: Date;
  teacherPositions: Types.ObjectId[];
  degrees: IDegree[];
}

export interface TeacherResponse {
  code: string;
  name: string;
  email: string;
  phoneNumber: string;
  isActive: boolean;
  address: string;
  teacherPositions: { code: string; name: string }[];
  degrees: { type: string; school: string }[];
}

export interface CreateTeacherPayload {
  user: {
    name: string;
    email: string;
    phoneNumber: string;
    address: string;
    identity?: string;
    dob?: string | Date;
    role?: string;
  };
  startDate: string | Date;
  endDate?: string | Date;
  teacherPositions?: string[];
  degrees?: Array<{
    type: string;
    school: string;
    major?: string;
    year?: number;
    isGraduated?: boolean;
  }>;
  isActive?: boolean;
}
