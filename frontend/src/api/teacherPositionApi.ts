import axios from "axios";
import type {
  TeacherPosition,
  CreateTeacherPositionPayload,
} from "../types/index";

const API_BASE = "http://localhost:8080";

export const getPositions = async () => {
  const res = await axios.get<TeacherPosition[]>(
    `${API_BASE}/teachers/teacher-position`
  );
  return res.data;
};

export const createPosition = async (payload: CreateTeacherPositionPayload) => {
  const res = await axios.post<TeacherPosition>(
    `${API_BASE}/teachers/teacher-position`,
    payload
  );
  return res.data;
};
