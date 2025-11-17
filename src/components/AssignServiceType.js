import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { assignServiceType } from '../services/serviceCenterService';

function AssignServiceType() {
  const [formData, setFormData] = useState({ mechanicId: '', serviceTypeId: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await assignServiceType(formData);
      alert('Service type assigned to mechanic');
      navigate('/mechanics');
    } catch {
      alert('Failed to assign service type');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Assign Service Type to Mechanic</h3>
      <input name="mechanicId" placeholder="Mechanic ID" onChange={handleChange} required />
      <input name="serviceTypeId" placeholder="Service Type ID" onChange={handleChange} required />
      <button type="submit">Assign</button>
    </form>
  );
}
export default AssignServiceType;