import axios from "axios";

const API_URL = "http://localhost:5000/api/orders";

export const createOrder = async (orderData, token) => {
  const config = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  };

  const { data } = await axios.post(
    API_URL,
    orderData,
    config
  );

  return data;
};

export const getMyOrders = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const { data } = await axios.get(
    `${API_URL}/myorders`,
    config
  );

  return data;
};