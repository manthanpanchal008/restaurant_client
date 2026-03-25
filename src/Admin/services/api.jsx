import axios from 'axios'



const API = axios.create({
    baseURL:"https://returent-backend.onrender.com/api"
})


export const getMenu = () => API.get("/menu")
export const getSignleMenu = (id) => API.get(`/menu/${id}`)
export const addMenu = (data) => API.post("/menu",data)
export const editMenu = (data,id) => API.put(`/menu/${id}`,data)
export const deleteMenu = (id) => API.get(`/menu/${id}`)

