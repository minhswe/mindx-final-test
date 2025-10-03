import { Router } from "express";
import TeacherRouter from "@/modules/teacher/teacher.route";

const router = Router();

router.use("/teachers", TeacherRouter);

export default router;
