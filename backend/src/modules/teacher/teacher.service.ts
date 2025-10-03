import { TeacherModel } from "./teacher.model";
import { ITeacher, TeacherResponse } from "./teacher.type";
import { UserModel } from "@/modules/user/user.model";
import { CreateTeacherPayload } from "./teacher.type";
import { v4 as uuidv4 } from "uuid";
import { RoleEnum } from "@/common/enum";
import { TeacherPositionModel } from "./position.model";

export const getAllTeachers = async (
  page: number,
  limit: number
): Promise<TeacherResponse[]> => {
  try {
    const skip = (page - 1) * limit;
    const teachers = await TeacherModel.find({ isActive: true })
      .populate("userId", "name email phoneNumber address") // Lấy thông tin từ User
      .populate("teacherPositions", "code name") // Lấy thông tin từ TeacherPosition
      .skip(skip)
      .limit(limit)
      .lean(); // Chuyển thành plain JavaScript object để dễ xử lý

    // Format dữ liệu trả về
    const formattedTeachers: TeacherResponse[] = teachers.map(
      (teacher: any) => ({
        code: teacher.code,
        name: teacher.userId?.name || "",
        email: teacher.userId?.email || "",
        phoneNumber: teacher.userId?.phoneNumber || "",
        isActive: teacher.isActive,
        address: teacher.userId?.address || "",
        teacherPositions: (teacher.teacherPositions ?? []).map((pos: any) => ({
          code: pos.code,
          name: pos.name,
        })),
        degrees: (teacher.degrees ?? []).map((deg: any) => ({
          type: deg.type,
          school: deg.school,
          major: deg.major,
          year: deg.year,
        })),
      })
    );
    console.log(`Format thành công ${formattedTeachers.length} records`);
    return formattedTeachers;
  } catch (error: any) {
    console.error("Lỗi khi lấy danh sách giáo viên:", error);
    throw new Error("Lỗi khi lấy danh sách giáo viên: " + error.message);
  }
};

export const getTeachersService = async (page: number, limit: number) => {
  const skip = (page - 1) * limit;

  const [teachers, total] = await Promise.all([
    TeacherModel.find().skip(skip).limit(limit),
    TeacherModel.countDocuments(),
  ]);

  return {
    data: teachers,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const createTeacherService = async (payload: CreateTeacherPayload) => {
  // 1) Kiểm tra email duy nhất
  const existingUser = await UserModel.findOne({ email: payload.user.email });
  if (existingUser) {
    throw new Error("Email đã tồn tại, vui lòng chọn email khác");
  }

  // 2) Tạo User
  const newUser = await UserModel.create({
    ...payload.user,
    role: payload.user.role || RoleEnum.TEACHER, // default role
  });

  // 3) Sinh code = uuid
  const code = uuidv4();

  // 4) Tạo Teacher
  const newTeacher = await TeacherModel.create({
    userId: newUser._id,
    code,
    startDate: payload.startDate,
    endDate: payload.endDate,
    teacherPositions: payload.teacherPositions || [],
    degrees: payload.degrees || [],
    isActive: payload.isActive ?? true,
  });

  // 5) Populate trước khi trả về
  return await TeacherModel.findById(newTeacher._id)
    .populate("userId", "name email phoneNumber address")
    .populate("teacherPositions", "code name")
    .lean();
};

export const getAllTeacherPositionsService = async () => {
  return await TeacherPositionModel.find().lean();
};

export const createTeacherPositionService = async (payload: {
  code: string;
  name: string;
}) => {
  // kiểm tra code đã tồn tại chưa
  const existing = await TeacherPositionModel.findOne({ code: payload.code });
  if (existing) {
    throw new Error("Code đã tồn tại, vui lòng chọn code khác");
  }

  return await TeacherPositionModel.create(payload);
};
