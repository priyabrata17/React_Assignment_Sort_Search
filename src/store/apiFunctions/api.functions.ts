import { axiosInstance } from "../../api/axiosInstance";

export const fetchUsers = async (query: string = "") => {
  try {
    if (query.trim() !== "") {
      const res = await axiosInstance.get(`/users?email_like=${query}`);
      return res?.data;
    }
    const res = await axiosInstance.get(`/users`);
    return res?.data;
  } catch (error: any) {
    throw new Error(
      error?.response?.data?.message || error?.message || "Something went wrong"
    );
  }
};
