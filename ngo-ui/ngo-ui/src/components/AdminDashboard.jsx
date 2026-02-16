import React, { useEffect, useState } from "react";
import axios from "axios";
import "../assets/css/AdminDashboard.css";
import { Modal, Button } from "react-bootstrap";

const API_BASE_URL = "http://localhost:8080/api/admin";

const AdminDashboard = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [helpdesk, setHelpdesk] = useState([]);
  const [users, setUsers] = useState([]);

  const [selectedVolunteer, setSelectedVolunteer] = useState(null);

  const [viewUser, setViewUser] = useState(null);

  const [selectedUser, setSelectedUser] = useState(null);
  const [editUser, setEditUser] = useState({
    username: "",
    email: "",
  });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      const [volRes, donRes, helpRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/getAllApplicationFormData`),
        axios.get(`${API_BASE_URL}/getAllDonationData`),
        axios.get(`${API_BASE_URL}/getHelpdeskData`),
      ]);

      setVolunteers(volRes.data || []);
      setDonations(donRes.data || []);
      setHelpdesk(helpRes.data || []);
    } catch (err) {
      console.log("Error loading dashboard panels");
    }

    try {
      const usersRes = await axios.get(`${API_BASE_URL}/getAllUserData`);
      setUsers(usersRes.data || []);
    } catch (err) {
      console.log("Error loading user data");
      setUsers([]);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    await axios.put(`${API_BASE_URL}/updateVolunteerStatus`, {
      id,
      status: newStatus,
    });
    fetchAllData();
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await axios.delete(`${API_BASE_URL}/deleteUser/${id}`);
      fetchAllData();
    } catch {
      alert("Error deleting user.");
    }
  };

  const handleEditUser = (u) => {
    setViewUser(null);

    setSelectedUser(u);
    setEditUser({
      username: u.username || "",
      email: u.email || "",
    });
  };

  const handleSaveUser = async () => {
    try {
      await axios.put(`${API_BASE_URL}/updateUser/${selectedUser.id}`, {
        username: editUser.username,
        email: editUser.email,
      });

      alert("User updated successfully.");
      setSelectedUser(null);
      fetchAllData();
    } catch (err) {
      alert("Failed to update user.");
    }
  };

  const totalDonations = donations.reduce(
    (sum, d) => sum + parseFloat(d.amount || 0),
    0
  );

  return (
    <div className="admin-dashboard container my-5">
      <h2 className="text-center fw-bold mb-4">Admin Dashboard</h2>

      {/* SUMMARY CARDS */}
      <div className="row text-center mb-5">
        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white p-3 rounded-4 shadow-sm">
            <h5>Total Donations</h5>
            <h3>₹{totalDonations.toLocaleString()}</h3>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white p-3 rounded-4 shadow-sm">
            <h5>Total Donors</h5>
            <h3>{donations.length}</h3>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-info text-white p-3 rounded-4 shadow-sm">
            <h5>Volunteers</h5>
            <h3>{volunteers.length}</h3>
          </div>
        </div>

        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-white p-3 rounded-4 shadow-sm">
            <h5>Helpdesk Messages</h5>
            <h3>{helpdesk.length}</h3>
          </div>
        </div>
      </div>

      {/* DONATIONS TABLE */}
      <div className="card p-3 mb-4 shadow-sm">
        <h4 className="fw-bold">Donations</h4>

        <table className="table table-striped table-bordered mt-3">
          <thead>
            <tr>
              <th>#</th>
              <th>Donor</th>
              <th>Email</th>
              <th>Amount</th>
              <th>Campaign</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((d, i) => (
              <tr key={d.id}>
                <td>{i + 1}</td>
                <td>{d.fullName}</td>
                <td>{d.email}</td>
                <td>₹{d.amount}</td>
                <td>{d.campaign}</td>
                <td>{new Date(d.createdAt).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* VOLUNTEERS TABLE */}
      <div className="card shadow-sm p-3 mb-5">
        <h4>Volunteer Applications</h4>

        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Campaign</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {volunteers.map((v) => (
              <tr key={v.id}>
                <td>{v.id}</td>

                {/* FIXED FULL NAME */}
                <td>{`${v.firstName || ""} ${v.lastName || ""}`}</td>

                <td>{v.email}</td>
                <td>{v.phone}</td>
                <td>{v.campaign}</td>

                <td>
                  <span
                    className={`badge ${
                      v.status === "approved"
                        ? "bg-success"
                        : v.status === "rejected"
                        ? "bg-danger"
                        : "bg-secondary"
                    }`}
                  >
                    {v.status}
                  </span>
                </td>

                <td>
                  <button
                    className="btn btn-sm btn-success me-2"
                    onClick={() => handleStatusChange(v.id, "approved")}
                  >
                    Accept
                  </button>

                  <button
                    className="btn btn-sm btn-danger me-2"
                    onClick={() => handleStatusChange(v.id, "rejected")}
                  >
                    Reject
                  </button>

                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => setSelectedVolunteer(v)}
                  >
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* HELPDESK */}
      <div className="card shadow-sm p-3 mb-5">
        <h4>Helpdesk Messages</h4>

        <table className="table table-bordered mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Message</th>
            </tr>
          </thead>

          <tbody>
            {helpdesk.map((msg) => (
              <tr key={msg.id}>
                <td>{msg.id}</td>
                <td>{msg.name}</td>
                <td>{msg.phone}</td>
                <td>{msg.email}</td>
                <td>{msg.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* USERS TABLE */}
      <div className="card shadow-sm p-3 mb-5">
        <h4>Registered Users</h4>

        <table className="table table-striped table-bordered mt-3">
          <thead>
            <tr>
              <th>ID</th>
              <th>Username</th>
              <th>Email</th>
              
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.username}</td>
                <td>{u.email}</td>
                

                <td>
                  <button
                    className="btn btn-sm btn-primary me-2"
                    onClick={() => {
                      setSelectedUser(null);
                      setViewUser(u);
                    }}
                  >
                    View
                  </button>

                  <button
                    className="btn btn-sm btn-warning me-2"
                    onClick={() => handleEditUser(u)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => handleDeleteUser(u.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* VOLUNTEER VIEW MODAL */}
      <Modal
        show={!!selectedVolunteer}
        onHide={() => setSelectedVolunteer(null)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Volunteer Details</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedVolunteer && (
            <>
              <p>
                <strong>Name:</strong>{" "}
                {`${selectedVolunteer.firstName || ""} ${
                  selectedVolunteer.lastName || ""
                }`}
              </p>

              <p>
                <strong>Email:</strong> {selectedVolunteer.email}
              </p>
              <p>
                <strong>Phone:</strong> {selectedVolunteer.phone}
              </p>
              <p>
                <strong>Address:</strong> {selectedVolunteer.address}
              </p>
              <p>
                <strong>City:</strong> {selectedVolunteer.city}
              </p>
              <p>
                <strong>State:</strong> {selectedVolunteer.state}
              </p>
              <p>
                <strong>Pincode:</strong> {selectedVolunteer.pincode}
              </p>
              <p>
                <strong>Campaign:</strong> {selectedVolunteer.campaign}
              </p>
              <p>
                <strong>Status:</strong> {selectedVolunteer.status}
              </p>
            </>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedVolunteer(null)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* USER VIEW MODAL */}
      <Modal show={!!viewUser} onHide={() => setViewUser(null)} centered>
        <Modal.Header closeButton>
          <Modal.Title>User Details</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {viewUser && (
            <>
              <p>
                <strong>Username:</strong> {viewUser.username}
              </p>
              <p>
                <strong>Email:</strong> {viewUser.email}
              </p>
            </>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setViewUser(null)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* USER EDIT MODAL */}
      <Modal
        show={!!selectedUser}
        onHide={() => setSelectedUser(null)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          {selectedUser && (
            <>
              <div className="mb-3">
                <label className="form-label fw-bold">Username</label>
                <input
                  type="text"
                  className="form-control"
                  value={editUser.username}
                  onChange={(e) =>
                    setEditUser({ ...editUser, username: e.target.value })
                  }
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={editUser.email}
                  onChange={(e) =>
                    setEditUser({ ...editUser, email: e.target.value })
                  }
                />
              </div>
            </>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setSelectedUser(null)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSaveUser}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default AdminDashboard;
