import React, { useEffect, useState } from "react";
import axios from "axios";
import closeIcon from '../../../images/close.png'
import "./ManageUsers.css";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:3000/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const toggleBlockUser = async (user) => {
    await axios.patch(`http://localhost:3000/users/${user.id}`, {
      isBlocked: !user.isBlocked,
    });
    fetchUsers();
  };

  const deactivateUser = async (id) => {
    await axios.patch(`http://localhost:3000/users/${id}`, {
      isActive: false,
    });
    fetchUsers();
  };

  return (
    <div className="admin-users-container">
      <h2>User Management</h2>

      <div className="users-grid">
        {users.map((user) => (
          <div key={user.id} className="user-card">
            <div className="user-header">
              <h4>{user.username || "Admin"}</h4>

              <span
                className={
                  user.isActive === false
                    ? "status inactive"
                    : user.isBlocked
                      ? "status blocked"
                      : "status active"
                }
              >
                {user.isActive === false
                  ? "Inactive"
                  : user.isBlocked
                    ? "Blocked"
                    : "Active"}
              </span>
            </div>

            <p className="email">{user.email}</p>
            <p className="role">Role: {user.role}</p>

            <div className="user-actions">
              <button className="view" onClick={() => setSelectedUser(user)}>
                View
              </button>

              {user.role !== "admin" && (
                <>
                  <button
                    className={user.isBlocked ? "success" : "danger"}
                    onClick={() => toggleBlockUser(user)}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>

                  {user.isActive !== false && (
                    <button
                      className="danger-outline"
                      onClick={() => deactivateUser(user.id)}
                    >
                      Deactivate
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {selectedUser && (
        <div className="user-overlay">
          <div className="user-panel">
            <div className="panel-header">
              <h3>User Details</h3>
              <button
                className="close-btn"
                onClick={() => setSelectedUser(null)}
              >
                <img src={closeIcon} alt="Close" className="close-icon" />
              </button>
            </div>

            <div className="panel-body">
              <div className="detail-row">
                <span>Name</span>
                <p>{selectedUser.username || "Admin"}</p>
              </div>

              <div className="detail-row">
                <span>Email</span>
                <p>{selectedUser.email}</p>
              </div>

              <div className="detail-row">
                <span>Role</span>
                <p>{selectedUser.role}</p>
              </div>

              <div className="detail-row">
                <span>User ID</span>
                <p>{selectedUser.id}</p>
              </div>

              <div className="detail-row">
                <span>Status</span>
                <p>
                  {selectedUser.isActive === false
                    ? "Inactive"
                    : selectedUser.isBlocked
                      ? "Blocked"
                      : "Active"}
                </p>
              </div>
            </div>

            <button
              className="close-main-btn"
              onClick={() => setSelectedUser(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageUsers;
