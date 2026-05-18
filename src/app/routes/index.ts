import express from "express";
import UseRouter from "../modules/student.route";

const router = express.Router();

router.get("/",(req,res) => {
    res.json({
        success: true,
        message: "Server running successfully",
    });
});

router.use("/api", UseRouter);

export default router;