import { useEffect, useState } from "react";

import AdminSidebar from "../components/AdminSidebar";

import {

  getAllUsers,

  updateUserRole,

} from "../services/adminService";

function AdminUsers() {

  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    fetchUsers();

  }, []);

  const fetchUsers = async () => {

    try {

      const data = await getAllUsers();

      setUsers(data.users);

    }

    catch (error) {

      console.error(error);

    }

    finally {

      setLoading(false);

    }

  };

  if (loading) {

    return <h2>Loading Users...</h2>;

  }

  const handleRoleChange = async (

  id,

  role

) => {

  try {

    await updateUserRole(

      id,

      role

    );

    fetchUsers();

  }

  catch (error) {

    console.error(error);

  }

};

  return (

    <div style={{ display: "flex" }}>

      <AdminSidebar />

      <div
        style={{
          flex: 1,
          padding: "40px",
        }}
      >

        <h1>Users</h1>

        <table
          border="1"
          cellPadding="10"
          style={{
            width: "100%",
            marginTop: "20px",
          }}
        >

          <thead>

            <tr>

              <th>ID</th>

              <th>Name</th>

              <th>Email</th>

              <th>Role</th>

            </tr>

          </thead>

          <tbody>

            {

              users.map((user) => (

                <tr key={user.id}>

                  <td>{user.id}</td>

                  <td>{user.fullName}</td>

                  <td>{user.email}</td>

                  <td>

  <select

    value={user.role}

    onChange={(e) =>

      handleRoleChange(

        user.id,

        e.target.value

      )

    }

  >

    <option value="USER">

      USER

    </option>

    <option value="ADMIN">

      ADMIN

    </option>

  </select>

</td>

                </tr>

              ))

            }

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default AdminUsers;