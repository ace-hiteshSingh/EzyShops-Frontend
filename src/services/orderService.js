import api from "./api";

export const getOrders = async () => {

  const response = await api.get(

    "/orders"

  );

  return response.data;

};

export const getOrderById = async (id) => {

  const response = await api.get(

    `/orders/${id}`

  );

  return response.data;

};

export const placeOrder = async (orderData) => {

  const response = await api.post(

    "/orders",

    orderData

  );

  return response.data;

};

export const cancelOrder = async (id) => {

  const response = await api.put(

    `/orders/${id}/cancel`

  );

  return response.data;

};

export const deleteOrder = async (id) => {

  const response = await api.delete(

    `/orders/${id}`

  );

  return response.data;

};