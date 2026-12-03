import mongoose from "mongoose"

const studentSchema = new mongoose.Schema({

    name:String,
    dob:String,
    address:String,
    skills:[String],
    certificate:String,
    skill:String,
    month:String,
    year:Number,
    department:String,
    college:String,
    degree:String,
    endyear:Number,
    cgpa:Number
},{timestamps:true})

const studentModel = mongoose.model("student",studentSchema)

export default studentModel