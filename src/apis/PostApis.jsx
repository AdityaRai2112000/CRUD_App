import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

// get methods
export const getPost = () => {
  return api.get("/posts");
};

// delete methods
export const deletePost = (id) => {
  return api.delete(`/posts/${id}`);
};

// Post methods

export const postData = (post) => {
  return api.post("/posts", post);
};

// put methods

export const updatePost = (id, post) => {
  return api.put(`/posts/${id}`, post);
};
