import express from "express"
import { createStudent, getStudent, removeStudent, updateStudent } from "../controller/Student.Controller.js"

export const studentRoutes = express.Router()

studentRoutes.post("/create",createStudent)

studentRoutes.get("/student",getStudent)

studentRoutes.put("/update/:id",updateStudent)

studentRoutes.delete("/remove/:id",removeStudent)