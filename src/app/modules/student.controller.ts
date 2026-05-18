import type { Request, Response } from "express";
import {StudentService} from "./student.service";

const createStudent = async (req: Request, res: Response) => {
    try{
        const result = await StudentService.createStudentIntoDB(req.body);

        res.status(201).json({
            success: true,
            message: "Message created successfully",
            data: result,
        });
    }catch(error:any){
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllStudent = async (req: Request, res: Response) => {
    try{
        const result = await StudentService.getAllStudentFromDB();

        res.status(201).json({
            success: true,
            data: result,
        });
    }catch(error: any){
        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

export const studentControl = {
    createStudent,
    getAllStudent,
}