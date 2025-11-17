import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  getAllServiceCenters,
  getAllMechanics,
  getAllServiceTypes
} from '../services/serviceCenterService';

function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [centers, setCenters] = useState([]);
  const [mechanics, setMechanics] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/User/all-users', {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    })
      .then(response => setUsers(response.data))
      .catch(() => alert('Unauthorized'));

    getAllServiceCenters()
      .then(res => setCenters(res.data))
      .catch(() => alert('Failed to fetch service centers'));

    getAllMechanics()
      .then(res => setMechanics(res.data))
      .catch(() => alert('Failed to fetch mechanics'));

    getAllServiceTypes()
      .then(res => setServiceTypes(res.data))
      .catch(() => alert('Failed to fetch service types'));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center fw-bold">🛠️ Admin Dashboard</h2>

     
      <div className="row g-4 mb-5">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column justify-content-between">
              <h5 className="card-title">📄 View All Invoices</h5>
              <p className="card-text">Browse and manage all generated invoices.</p>
              <button className="btn btn-primary mt-auto" onClick={() => navigate('/admin/invoices')}>
                Go to Invoices
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column justify-content-between">
              <h5 className="card-title">🧾 Create Invoice</h5>
              <p className="card-text">Generate a new invoice using a booking ID.</p>
              <button className="btn btn-success mt-auto" onClick={() => navigate('/admin/create-invoice')}>
                Create Invoice
              </button>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body d-flex flex-column justify-content-between">
              <h5 className="card-title">🔄 Update Invoice</h5>
              <p className="card-text">Modify an existing invoice by booking ID.</p>
              <button className="btn btn-warning mt-auto" onClick={() => navigate('/admin/update-invoice')}>
                Update Invoice
              </button>
            </div>
          </div>
        </div>
      </div>

      
      <div className="mb-4">
        <h4>🔧 Management Links</h4>
        <ul className="list-group list-group-flush">
          <li className="list-group-item"><Link to="/add-service-center">Add Service Center</Link></li>
          <li className="list-group-item"><Link to="/add-mechanic">Add Mechanic</Link></li>
          <li className="list-group-item"><Link to="/add-service-type">Add Service Type</Link></li>
          {/* <li className="list-group-item"><Link to="/assign-service-type">Assign Service Type</Link></li> */}
        </ul>
      </div>

      <hr />

      {/* Users Table */}
      <section className="mb-5">
        <h4 className="mb-3">👥 All Users</h4>
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>User ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map(user => (
                  <tr key={user.userId}>
                    <td>{user.userId}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="text-center">No users found</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Service Centers */}
      <section className="mb-5">
        <h4 className="mb-3">🏢 Service Centers</h4>
        <ul className="list-group">
          {centers.map(center => (
            <li key={center.serviceCenterId} className="list-group-item">
              <strong>{center.name}</strong> — {center.location} ({center.contact})
            </li>
          ))}
        </ul>
      </section>

      {/* Mechanics */}
      <section className="mb-5">
        <h4 className="mb-3">🧑‍🔧 Mechanics</h4>
        <ul className="list-group">
          {mechanics.map(mechanic => (
            <li key={mechanic.mechanicId} className="list-group-item">
              <strong>{mechanic.name}</strong> — {mechanic.expertise} (Center ID: {mechanic.serviceCenterId})
            </li>
          ))}
        </ul>
      </section>

      {/* Service Types */}
      <section className="mb-5">
        <h4 className="mb-3">🛠️ Service Types</h4>
        <ul className="list-group">
          {serviceTypes.map(type => (
            <li key={type.serviceTypeId} className="list-group-item">
              <strong>{type.description}</strong> — ₹{type.price}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AdminDashboard;
