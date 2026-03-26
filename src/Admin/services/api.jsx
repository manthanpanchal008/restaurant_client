import axios from 'axios'



const API = axios.create({
    baseURL:"https://returent-backend.onrender.com/api"
    // baseURL:"http://localhost:3000/api"
})


export const getMenu = () => API.get("/menu")
export const getSignleMenu = (id) => API.get(`/menu/${id}`)
export const addMenu = (data) => API.post("/menu",data)
export const editMenu = (data,id) => API.put(`/menu/${id}`,data)
export const deleteMenu = (id) => API.get(`/menu/${id}`)

export const getServices = () => API.get("/services");
export const getSingleService = (id) => API.get(`/services/${id}`);
export const deleteService = (id) => API.delete(`/services/${id}`);
export const editService = (data, id) =>API.put(`/services/${id}`, data);
export const addService = (data) => API.post("/services", data);

export const addBlog = (data) => API.post("/blog", data);
export const getBlogs = () => API.get("/blog");
export const getSingleBlog = (id) => API.get(`/blog/${id}`);
export const editBlog = (data, id) => API.put(`/blog/${id}`, data);
export const deleteBlog = (id) => API.delete(`/blog/${id}`);

export const getTeam = () => API.get("/team");
export const getSingleTeam = (id) => API.get(`/team/${id}`);
export const addTeam = (data) => API.post("/team", data);
export const editTeam = (data, id) => API.put(`/team/${id}`, data);
export const deleteTeam = (id) => API.delete(`/team/${id}`);