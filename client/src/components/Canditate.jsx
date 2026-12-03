import { useState } from "react"
import { createStudent, getStudent, removeStudent, updateStudent } from "../Api/api"
import { useEffect } from "react"


const Canditate = () => {
  const [formData , setFormData] = useState({
           name:"",
            dob:"",
            address:"",
            skills:[],
            certificate:"",
            skill:"",
            month:"",
            year:"",
            department:"",
            college:"",
            degree:"",
            endyear:"",
            cgpa:""
  })


  const [studentData,setStudentData]=useState([])

  const [editId , setEditId]=useState(null)

 

   useEffect(()=>{
     const fetchData = async()=>{
       try {
         const res = await getStudent()
         setStudentData(res.data.users)
       } catch (error) {
         console.log(error.response?.data?.msg)
       }
     }
     fetchData()
   },[])

  


  const handlechange = (e)=>{
    const {name,value} = e.target;
    setFormData({...formData,[name]:value})
  }

  const handlesubmit = async(e)=>{
    e.preventDefault()

    try {
     if (editId) {
        const res = await updateStudent(editId,formData)
        setStudentData((currentStudents) =>
          currentStudents.map((student) =>
            student._id === editId ? res.data.updateUser : student
          )
        )
        alert(res.data.msg)
        setEditId(null)
      }
      else{
        const res = await createStudent(formData)
        alert(res.data.msg)
        setStudentData((currentStudents)=>[...currentStudents,res.data.Students])
      }
      setFormData({
           name:"",
            dob:"",
            address:"",
            skills:[],
            certificate:"",
            skill:"",
            month:"",
            year:"",
            department:"",
            college:"",
            degree:"",
            endyear:"",
            cgpa:""
  })
    } catch (error) {
      console.log(error)
    }

  }

   const handleEdit = (student) => {
    setFormData({
           name:student.name,
            dob:student.dob,
            address:student.address,
            skills:student.skills,
            certificate:student.certificate,
            skill:student.skill,
            month:student.month,
            year:student.year,
            department:student.department,
            college:student.college,
            degree:student.degree,
            endyear:student.endyear,
            cgpa:student.cgpa
    })
    setEditId(student._id)
  }

  const handleDelete = async (id) => {
    try {
      await removeStudent(id)
      setStudentData((currentStudents) =>
        currentStudents.filter((student) => student._id !== id)
      )
      if (editId === id) {
        setEditId(null)
       setFormData({
           name:"",
            dob:"",
            address:"",
            skills:[],
            certificate:"",
            skill:"",
            month:"",
            year:"",
            department:"",
            college:"",
            degree:"",
            endyear:"",
            cgpa:""
  })
      }
    } catch (error) {
      console.error( error.response?.data?.msg)
    }
  }






  return (
    <> 
    <div className="bg-amber-50 h-500">
    <div className="mx-100 p-5 flex items-center justify-center text-3xl  ">CANDITATE REGISTER</div>
     <div className="justify-center items-center flex">
      <form  onSubmit={handlesubmit} className="border  w-120 items-center justify-center bg-amber-800 p-10">
        <label className="text-xl text-white">
          Name:
          <input className="border-2 w-50 m-2" type="text" placeholder="Entre the Name " name="name" value={formData.name} required  onChange={handlechange} />
        </label><br></br>
         <label className="text-xl text-white">
          DOB:
          <input className="border-2 w-50 m-2" type="date" placeholder="Entre the DOB " name="dob" value={formData.dob} required onChange={handlechange}/>
        </label><br></br>
         <label className="text-xl text-white">
          Address:
          <input className="border-2 w-50 m-2" type="text" placeholder="Entre the Adsress " name="address" value={formData.address} required onChange={handlechange}/>
        </label><br></br>
         <label className="text-xl text-white">
          Skills:
          {
            ["react","node","express","javascript","SQL","MongoDB"].map((item)=>(
               <input key={item} type="checkbox"
                name="skills"
                value={item}
                checked={formData.skills.includes(item)}
            onChange={handlechange}/>
            ))
          }
        </label><br></br>
        
         <label className="text-xl text-white">
          certificatesName:
           <input className="border-2 w-50 m-2" type="text"  placeholder="enter the certificate Name" name="certificate" value={formData.certificate} required onChange={handlechange}/><br></br>
            <label className="text-xl">skills:<input className="border-2 w-50 m-2" type="text" placeholder="enter your Skill" name="skill" value={formData.skill} required onChange={handlechange}/></label><br></br>
           <label className="text-xl">Month:<input className="border-2 w-50 m-2" type="month"  name="month" value={formData.month} required onChange={handlechange}/></label><br></br>
            <label className="text-xl">year:<input className="border-2 w-50 m-2" type="number" placeholder="enter the year" name="year" value={formData.year} required onChange={handlechange}/></label>
        </label><br></br>

         <label className="text-xl text-white">
          Department:
          <select name="department" value={formData.department} onChange={handlechange} >
            
            <option className="text-black" value="">SelectDepartment</option>
            <option className="text-black" value="B.TECH">B.TECH</option>
            <option className="text-black" value="B.E">B.E</option>
            <option  className="text-black" value="BSC">BSC</option>
            <option  className="text-black" value="MSC">MSC</option>
             
          </select>
          
        </label><br></br>

         <label className="text-xl text-white">
          college Name :
          <input className="border-2 w-50 m-2" type="text" placeholder="enter the college name" name="college" value={formData.college} required onChange={handlechange} />
        </label><br></br>

         <label className="text-xl text-white">
          Degree:
          <input className="border-2 w-50 m-2" type="text" placeholder="enter the Degree" name="degree" value={formData.degree} required onChange={handlechange} />
        </label><br></br>
         <label className="text-xl text-white">
          Year of PassOut :
          <input className="border-2 w-50 m-2" type="number" placeholder="enter the year of Passedout" name="endyear" value={formData.endyear} required onChange={handlechange} />
        </label><br></br>
         <label className="text-xl text-white">
          CGPA:
          <input className="border-2 w-50 m-2" type="tel" placeholder="enter the cgpa" name="cgpa" value={formData.cgpa} maxLength={4} required onChange={handlechange} />
        </label><br></br>

       <button className="bg-amber-50 rounded-xl w-50 m-2 text-black " type="submit">{editId ? "Update Student" : "Add Student"}</button>
      </form>
     </div>

     <div className="  flex  m-20 gap-5  ">
      {
        studentData.map((student)=>(
          <div className="border bg-amber-800 text-xl text-white  rounded-2xl w-80 p-5 m-5 flex items-center justify-center" key={student._id}>
           <ol  >
            <li> Name:  {student.name}</li>
            <li>DOB:    {student.dob}</li>
            <li>Address:   {student.address}</li>
            <li>Skills:   {student.skills}</li>
            <li>Certificate:   {student.certificate}</li>
            <li>Skill:  {student.skill}</li>
            <li>Certificate complete Month:   {student.month}</li>
            <li>Certificate complete Year   {student.year}</li>
            <li>Department:   {student.department}</li>
            <li>College:   {student.college}</li>
            <li>Degree:   {student.degree}</li>
            <li>Year of PassOut:   {student.endyear}</li>
            <li>CGPA:    {student.cgpa}</li>
            <button className="bg-amber-50 rounded-xl w-50 m-2 text-black " type="button" onClick={() => handleEdit(student)}>
              Edit
            </button>
            <button className="bg-amber-50 rounded-xl w-50 m-2 text-black" type="button" onClick={() => handleDelete(student._id)}>
              Delete
            </button>
            
          
           </ol>
           </div>
           
        ))
        
      }
  
     </div>
</div>
    
    </>
  )
}

export default Canditate