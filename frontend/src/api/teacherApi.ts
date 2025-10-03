import axios from "axios";
import type { TeacherResponse, CreateTeacherPayload } from "../types/index";

const API_BASE = "http://localhost:8080"; // Thay bằng base URL thực tế

export const getTeachers = async (page: number, limit: number = 10) => {
  const res = await axios.get<{
    data: TeacherResponse[];
    pagination: {
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  }>(`${API_BASE}/teachers`, { params: { page, limit } });
  console.log(res.data);
  return res.data;
};

export const createTeacher = async (payload: CreateTeacherPayload) => {
  const res = await axios.post<TeacherResponse>(
    `${API_BASE}/teachers`,
    payload
  );
  return res.data;
};
