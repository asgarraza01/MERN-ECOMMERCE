import axios from "axios";

const API_URL = "http://localhost:5000/api/products";

export const getProducts = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};
export const getProductById = async (id) => {
  const { data } = await axios.get(`${API_URL}/${id}`);
  return data;
};
export const getAdminProducts = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const { data } = await axios.get(
    `${API_URL}/admin/products`,
    config
  );

  return data;
};
export const deleteProduct = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const { data } = await axios.delete(
    `${API_URL}/${id}`,
    config
  );

  return data;
};
export const createProduct = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const { data } = await axios.post(
    API_URL,
    {},
    config
  );

  return data;
};

export const seedProducts = async () => {
  const { data } = await axios.post(`${API_URL}/seed`);
  return data;
};
export const updateProduct = async (
  product,
  token
) => {
  const config = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };

  const { data } = await axios.put(
    `${API_URL}/${product._id}`,
    product,
    config
  );

  return data;
};
export const uploadProductImage = async (
  formData,
  token
) => {
  const config = {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${token}`,
    },
  };

  const { data } = await axios.post(
    "http://localhost:5000/api/upload",
    formData,
    config
  );

  return data;
};