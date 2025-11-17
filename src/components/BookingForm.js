import React, { useEffect, useState } from 'react';
import bookingApi from '../services/bookingApi';
import { getVehiclesByUser } from '../services/vehicleService';
import { getAllServiceCenters, getAllServiceTypes } from '../services/serviceCenterService';
import '../styling/BookingForm.css';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    vehicleId: '',
    serviceCenterId: '',
    serviceTypeId: '',
    date: '',
    timeSlot: ''
  });

  const [vehicles, setVehicles] = useState([]);
  const [serviceCenters, setServiceCenters] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  const timeSlots = [
    '09:00 AM - 11:00 AM',
    '11:00 AM - 01:00 PM',
    '02:00 PM - 04:00 PM',
    '04:00 PM - 06:00 PM'
  ];

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (userId) {
      getVehiclesByUser(userId)
        .then(res => setVehicles(res.data))
        .catch(err => console.error('Error fetching vehicles:', err));
    }

    getAllServiceCenters()
      .then(res => setServiceCenters(res.data))
      .catch(err => console.error('Error fetching service centers:', err));

    getAllServiceTypes()
      .then(res => setServiceTypes(res.data))
      .catch(err => console.error('Error fetching service types:', err));
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'serviceTypeId') {
      const selected = serviceTypes.find(st => String(st.serviceTypeId) === value);
      setSelectedService(selected || null);
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await bookingApi.post('/booking', formData);
      alert('✅ Booking created successfully!');
    } catch (error) {
      console.error(error);
      alert('❌ Booking failed.');
    }
  };

  return (
    <div className="booking-wrapper">
      <div className="booking-card">
        
        <div className="booking-visual">
          <div className="service-image-css"></div>
        </div>

        

        <div className="booking-form">
          <h3 className="text-center mb-4 fw-bold" style={{ color: '#ffffff' }}>
            🛠️ Book Your Service
          </h3>
          <form onSubmit={handleSubmit} className="row g-3">
            <div className="col-12">
              <label className="form-label">Vehicle</label>
              <select
                name="vehicleId"
                className="form-select"
                value={formData.vehicleId}
                onChange={handleChange}
                required
              >
                <option value="">Select Vehicle</option>
                {vehicles.map(v => (
                  <option key={v.vehicleId} value={v.vehicleId}>
                    {v.make} {v.model}
                  </option>
                ))}

              </select>
            </div>

            <div className="col-12">
              <label className="form-label">Service Center</label>
              <select name="serviceCenterId" className="form-select" value={formData.serviceCenterId} onChange={handleChange} required>
                <option value="">Select Service Center</option>
                {serviceCenters.map(sc => (
                  <option key={sc.serviceCenterId} value={sc.serviceCenterId}>
                    {sc.name}, {sc.location}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12">
              <label className="form-label">Service Type</label>
              <select name="serviceTypeId" className="form-select" value={formData.serviceTypeId} onChange={handleChange} required>
                <option value="">Select Service Type</option>
                {serviceTypes.map(st => (
                  <option key={st.serviceTypeId} value={st.serviceTypeId}>
                    {st.description}
                  </option>
                ))}
              </select>
              {selectedService && (
                <div className="mt-2 small text-muted">
                  💰 ₹{selectedService.price} — {selectedService.description}
                </div>
              )}
            </div>

            <div className="col-md-6">
              <label className="form-label">Date</label>
              <input type="date" name="date" className="form-control" value={formData.date} onChange={handleChange} required />
            </div>

            <div className="col-md-6">
              <label className="form-label">Time Slot</label>
              <select name="timeSlot" className="form-select" value={formData.timeSlot} onChange={handleChange} required>
                <option value="">Select Time Slot</option>
                {timeSlots.map(slot => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>

            <div className="col-12 text-center mt-3">
              <button type="submit" className="btn btn-book px-5 py-2">
                🚀 Confirm Booking
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;
