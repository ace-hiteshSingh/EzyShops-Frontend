import api from "./api";

export const getDashboardStats = async () => {

  const response = await api.get(

    "/admin/dashboard"

  );

  return response.data;

};

export const getAllOrders = async () => {

  const response = await api.get(

    "/admin/orders"

  );

  return response.data;

};

export const updateOrderStatus = async (id, orderStatus) => {

  const response = await api.put(

    `/admin/orders/${id}`,

    {

      orderStatus,

    }

  );

  return response.data;

};

export const getAllUsers = async () => {

  const response = await api.get(

    "/admin/users"

  );

  return response.data;

};

export const updateUserRole = async (id, role) => {

  const response = await api.put(

    `/admin/users/${id}`,

    {

      role,

    }

  );

  return response.data;

};