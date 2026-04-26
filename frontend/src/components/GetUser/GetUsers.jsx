import { useState, useEffect } from "react";
import { getUsers } from "../../utils";
import "./index.css";

const GetUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data.data || data);
      } catch (err) {
        setError("Failed to load users. Is the backend running?");
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  const filtered = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return (
    <div className="loader-wrap">
      <div className="spinner" />
      <p>Fetching users…</p>
    </div>
  );

  if (error) return <div className="error-box">{error}</div>;

  return (
    <div className="users-container">
      <div className="users-header">
        <h1>User <span>Directory</span></h1>
        <p className="subtitle">{users.length} registered users</p>
        <input
          className="search-input"
          type="text"
          placeholder="Search by name or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="no-results">No users found.</p>
      ) : (
        <div className="users-grid">
          {filtered.map((user, i) => (
            <div className="user-card" key={user._id || i} style={{ "--i": i }}>
              <div className="avatar">
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div className="user-info">
                <h3>{user.name}</h3>
                <p className="email">{user.email}</p>
                {user.age && <p className="meta">Age: {user.age}</p>}
                <span className={`badge ${user.role === "admin" ? "admin" : "user"}`}>
                  {user.role || "user"}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GetUsers;
