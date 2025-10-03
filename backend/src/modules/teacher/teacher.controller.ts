import { Request, Response } from "express";
import * as TeacherService from "./teacher.service";

export const getAllTeachers = async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const teachers = await TeacherService.getAllTeachers(page, limit);
    res.status(200).json({
      success: true,
      data: teachers,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message || "Lỗi server khi lấy danh sách giáo viên",
    });
  }
};

export const createTeacher = async (req: Request, res: Response) => {
  console.log("createTeacher:", req.body); // Debugging line
  try {
    const teacher = await TeacherService.createTeacherService(req.body);
    res.status(201).json({
      success: true,
      message: "Tạo giáo viên thành công",
      data: teacher,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: "Lỗi khi tạo giáo viên: " + error.message,
    });
  }
};

export const getAllTeacherPositions = async (req: Request, res: Response) => {
  try {
    const data = await TeacherService.getAllTeacherPositionsService();
    res.status(200).json({
      message: "Lấy danh sách vị trí công tác thành công",
      data,
    });
  } catch (error) {
    res.status(500).json({
      message: "Lỗi server",
      error: (error as Error).message,
    });
  }
};

export const createTeacherPosition = async (req: Request, res: Response) => {
  console.log("createTeacherPosition:", req.body); // Debugging line
  try {
    const newPosition = await TeacherService.createTeacherPositionService(
      req.body
    );
    res.status(201).json({
      message: "Tạo mới vị trí công tác thành công",
      data: newPosition,
    });
  } catch (error) {
    res.status(400).json({
      message: (error as Error).message,
    });
  }
};
