import api from "./api";

// GET profile of the logged-in user
const getProfile = () => api.get("/users/me");

// // GET
// const getUsers = () => api.get("/users");

// // GET by ID
// const getUser = (id) => api.get(`/users/${id}`);

// // POST
// const createUser = (data) => api.post("/users", data);

// // PUT
// const updateUser = (id, data) => api.put(`/users/${id}`, data);

// // DELETE
// const deleteUser = (id) => api.delete(`/users/${id}`);

export default { getProfile };
