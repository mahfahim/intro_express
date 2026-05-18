import type {Istudent} from "./student.interface";
import pool from "../db/index";

const createStudentIntoDB = async (data: Istudent) => {
    const { name, semester, faculty} = data;

    const result = await pool.query(
        
        `
            INSERT INTO Student(name, semester, faculty)
            VALUES($1,$2,$3)
            RETURNING *
        `,
        [name, semester, faculty]
    );

    return result.rows[0];
};

const getAllStudentFromDB = async () => {
    const result = await pool.query(`
        SELECT * FROM Student
    `);
    return result.rows;
};


export const StudentService = {

    createStudentIntoDB,
    getAllStudentFromDB,

}