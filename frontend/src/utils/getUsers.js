import { fetchUsers } from "../api/user";

export const getUsers = async () => {
  try {
    const data = await fetchUsers();
    return data;
  } catch (error) {
    console.error("Failed to fetch users:", error);
    throw error;
  }
};
