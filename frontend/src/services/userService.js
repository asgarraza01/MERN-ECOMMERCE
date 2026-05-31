import axios from "axios";

const API_URL = "http://localhost:5000/api/users";

export const loginUser = async (email, password) => {
  const { data } = await axios.post(`${API_URL}/login`, {
    email,
    password,
  });

  return data;
};
export const registerUser = async (name, email, password) => {
  const { data } = await axios.post(`${API_URL}/register`, {
    name,
    email,
    password,
  });


  return data;
};

  export const logoutUser = async () => {
  const { data } = await axios.post(`${API_URL}/logout`);
  return data;
};