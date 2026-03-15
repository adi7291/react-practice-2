import { useState, useEffect } from "react";
import "./01-fetchApi.css";

const FetchApi = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchApi = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      if (!response.ok) {
        return new Error("Failed to fetch data");
      }
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchApi();
  }, []);

  if (loading) {
    return <div>Loading Fetch Data.....</div>;
  }
  if (error) {
    return <div>Error:{error}</div>;
  }
  if (!users.length) {
    return <div>Users Not Found...</div>;
  }

  return (
    <div className="container">
      <h3>The Users List.</h3>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{`${user.address?.street},${user.address?.city}`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FetchApi;
