import studentModel from "../model/student.js"

export const createStudent = async(req,res)=>{
    try {
        const {
            name,
            dob,
            address,
            skills,
            certificate,
            skill,
            month,
            year,
            department,
            college,
            degree,
            endyear,
            cgpa
        } = req.body

        if( !name||
            !dob||
            !address||
            !skills||
            !certificate||
            !skill||
            !month||
            !year||
            !department||
            !college||
            !degree ||
            !endyear||
            !cgpa){
                return res.status(400).json({msg:"please fill all fileds"})
            }

           const Students = await studentModel.create({ name,
            dob,
            address,
            skills,
            certificate,
            skill,
            month,
            year,
            department,
            college,
            degree,
            endyear,
            cgpa})

            res.status(201).json({msg:"Register Succesfully",Students})
    } catch (error) {
        res.status(500).json({msg:error.message})
    }
}

export const getStudent = async(req,res)=>{
    try {
        const users = await studentModel.find()
        res.status(200).json({msg:"Succesfully get Users",users})
    } catch (error) {
        res.status(500).json({msg:error.message})
    }
}


export const updateStudent = async(req,res)=>{
    try {
        const {id}=req.params
      
        if(!id){
            return res.status(400).json({msg:"Id is required "})

        }

        const updateUser = await studentModel.findByIdAndUpdate(id,req.body,{
            returnDocument:"after",
            runValidators:true
        })
       res.status(200).json({msg:"update succesfully ",updateUser})
    } catch (error) {
        res.status(500).json({msg:error.message})
    }
}

export const removeStudent = async(req,res)=>{
    try {
        const {id}=req.params 
        if(!id){
            return res.status(400).json({msg:"Id is Required"})
        }

        const removeUser = await studentModel.findByIdAndDelete(id)
        res.status(200).json({msg:"remove Succesfully",removeUser})
    } catch (error) {
       res.status(500).json({msg:error.message})   
    }
}