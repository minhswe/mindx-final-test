export interface TeacherResponse {
  _id: string;
  code: string;
  name: string;
  email: string;
  phoneNumber?: string;
  address?: string;
  isActive: boolean;
  startDate?: string;
  endDate?: string;
  teacherPositions: {
    _id: string;
    code: string;
    name: string;
  }[];
  degrees: {
    type: string;
    school: string;
    major?: string;
    year?: number;
  }[];
}

export interface Degree {
  type: string;
  school: string;
  major: string;
  year: number;
}

export interface TeacherPosition {
  _id: string;
  code: string;
  name: string;
}

export interface CreateTeacherPayload {
  user: {
    name: string;
    email: string;
    phoneNumber?: string;
    address?: string;
    identity?: string;
    dob?: string;
    role?: string;
  };
  startDate?: string;
  endDate?: string;
  teacherPositions?: string[]; // gửi array _id của TeacherPosition
  degrees?: {
    type: string;
    school: string;
    year?: number;
    major?: string;
  }[];
  isActive?: boolean;
}

export interface CreateTeacherPositionPayload {
  code: string;
  name: string;
}
