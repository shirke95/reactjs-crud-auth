import api from "./api";

const getAll = () => api.get("/tutorials/");

const get = (id) => api.get(`/tutorials/${id}`);

const create = (data) => api.post("/tutorials/", data);

const update = (id, data) => api.put(`/tutorials/${id}`, data);

const remove = (id) => api.delete(`/tutorials/${id}`);

const removeAll = () => api.delete("/tutorials");

const findByTitle = (title) => api.get(`/tutorials?title=${title}`);

export { getAll, get, create, update, remove, removeAll, findByTitle };
