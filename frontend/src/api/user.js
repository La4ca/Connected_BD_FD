import API from "./index";

export const fetchUsers = async () => {
  const response = await API.get("/users");
  return response.data;
};

export const fetchUserById = async (id) => {
  const response = await API.get(`/users/${id}`);
  return response.data;
};
