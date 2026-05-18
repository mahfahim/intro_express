import pool from "./index";

const mydb = async () => {
    try{
      await pool.query(`
            CREATE TABLE IF NOT EXISTS Student(
            id SERIAL PRIMARY KEY,
            name VARCHAR(20),
            semester INT,
            faculty VARCHAR(20),

            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )        
            ` );
            console.log("Database connected successfully");
    }catch (error){
        console.log(error);
    }
};

export default mydb;