import  express from "express";
import {studentControl} from "./student.controller";

const UseRouter = express.Router();

UseRouter.post("/student", studentControl.createStudent);
UseRouter.get("/student", studentControl.getAllStudent);

export default UseRouter;