import { useEffect, useState } from "react";
import { getAdminOverview } from "../services/adminService";

function Admin() {
  const [data, setData] = useState(null);

  useEffect(() => {
    loadAdminData();
  }, []);

  const loadAdminData = async () => {
    try {
      const response = await getAdminOverview();

      console.log("ADMIN =", response);

      setData(response);
    } catch (error) {
      console.log(error);
    }
  };

  if (!data) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>Admin Dashboard</h1>

      <p>
        <strong>Total Users:</strong>
        {" "}
        {data.users}
      </p>

      <p>
        <strong>Total Documents:</strong>
        {" "}
        {data.documents}
      </p>

      <p>
        <strong>Total Conversations:</strong>
        {" "}
        {data.conversations}
      </p>
    </div>
  );
}

export default Admin;