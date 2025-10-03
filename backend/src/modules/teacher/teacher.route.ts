import { Router } from "express";
import * as TeacherController from "./teacher.controller";

const teacherRouter = Router();

teacherRouter.get("/", TeacherController.getAllTeachers);

teacherRouter.post("/", TeacherController.createTeacher);

teacherRouter.get(
  "/teacher-position",
  TeacherController.getAllTeacherPositions
);

teacherRouter.post(
  "/teacher-position",
  TeacherController.createTeacherPosition
);

export default teacherRouter;
