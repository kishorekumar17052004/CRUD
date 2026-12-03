import axios from "axios"

const Api = axios.create({
    baseURL:import.meta.env.VITE_API_BASE_URL
})


export const createStudent = (student)=>Api.post("/create",student)

export const getStudent = ()=>Api.get("/student")

export const updateStudent = (id,student)=>Api.put(`/update/${id}`,student)

export const removeStudent = (id)=>Api.delete(`/remove/${id}`)

