import React, { useState, useEffect } from 'react';
import { fetchFacilities, createFacility, updateFacility, deleteFacility } from '../services/api';
import FacilityCard from './FacilityCard';

const FacilityCatalogue = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [showForm, setShowForm] = useState(false);
  const [editingFacility, setEditingFacility] = useState(null);
  const [formData, setFormData] = useState({ name: '', type: 'Room', status: 'Available', capacity: '' });

  // Filtering states
  const [filterType, setFilterType] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterMinCapacity, setFilterMinCapacity] = useState('');

  useEffect(() => {
    loadFacilities();
  }, []);

  const loadFacilities = async () => {
    try {
      const data = await fetchFacilities();
      // Sort by ID to preserve order
      setFacilities(data.sort((a,b) => a.id - b.id));
    } catch (error) {
      console.error("Failed to load facilities", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenForm = (facility = null) => {
    if (facility) {
      setEditingFacility(facility);
      setFormData({ 
        name: facility.name, 
        type: facility.type, 
        status: facility.status, 
        capacity: facility.capacity || '' 
      });
    } else {
      setEditingFacility(null);
      setFormData({ name: '', type: 'Room', status: 'Available', capacity: '' });
    }
    setShowForm(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingFacility(null);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      ...formData,
      capacity: formData.capacity !== '' && formData.capacity !== null ? parseInt(formData.capacity, 10) : null
    };

    try {
      if (editingFacility) {
        await updateFacility(editingFacility.id, payload);
      } else {
        await createFacility(payload);
      }
      handleCloseForm();
      loadFacilities();
    } catch (error) {
      console.error("Failed to save facility", error);
      alert("Error saving facility configuration.");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this facility?')) {
      try {
        await deleteFacility(id);
        loadFacilities();
      } catch (error) {
        console.error("Failed to delete facility", error);
      }
    }
  };

  const filteredFacilities = facilities.filter(fac => {
    if (filterType && fac.type !== filterType) return false;
    if (filterStatus && fac.status !== filterStatus) return false;
    if (filterMinCapacity && (!fac.capacity || fac.capacity < parseInt(filterMinCapacity, 10))) return false;
    return true;
  });

  if (loading) return <div className="loading">Initializing Hub Systems...</div>;

  return (
    <div className="catalogue-container">
      <div className="catalogue-header">
        <h2>Facilities & Assets</h2>
        <button onClick={() => handleOpenForm()} className="add-btn">+ Create Facility</button>
      </div>

      <div className="filter-bar glass-panel">
        <div className="filter-group">
          <label>Filter by Type:</label>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}>
            <option value="">All Types</option>
            <option value="Room">Room</option>
            <option value="Lecture Hall">Lecture Hall</option>
            <option value="Computer Lab">Computer Lab</option>
            <option value="Projector">Projector</option>
            <option value="Microphone">Microphone</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Filter by Status:</label>
          <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">All Statuses</option>
            <option value="Available">Available</option>
            <option value="Booked">Booked</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Min Capacity:</label>
          <input 
            type="number" 
            placeholder="e.g. 20" 
            value={filterMinCapacity} 
            onChange={e => setFilterMinCapacity(e.target.value)} 
          />
        </div>
        {(filterType || filterStatus || filterMinCapacity) && (
          <button className="clear-filters-btn" onClick={() => {
            setFilterType('');
            setFilterStatus('');
            setFilterMinCapacity('');
          }}>
            Clear Filters
          </button>
        )}
      </div>

      {showForm && (
        <div className="form-modal glass-panel">
          <h3>{editingFacility ? 'Edit Facility' : 'New Facility'}</h3>
          <form onSubmit={handleSave} className="facility-form">
            <div className="form-group">
              <label>Name</label>
              <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Main Lecture Hall" />
            </div>
            <div className="form-group">
              <label>Type</label>
              <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option value="Room">Room</option>
                <option value="Lecture Hall">Lecture Hall</option>
                <option value="Computer Lab">Computer Lab</option>
                <option value="Projector">Projector</option>
                <option value="Microphone">Microphone</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="Available">Available</option>
                <option value="Booked">Booked</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
            <div className="form-group">
              <label>Capacity</label>
              <input type="number" value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} placeholder="e.g. 50" />
            </div>
            
            <div className="form-actions">
              <button type="submit" className="save-btn">{editingFacility ? 'Update' : 'Create'}</button>
              <button type="button" onClick={handleCloseForm} className="cancel-btn">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="resource-grid">
        {filteredFacilities.length === 0 ? (
          <div className="empty-state glass-panel">No facilities found matching your criteria.</div>
        ) : (
          filteredFacilities.map(fac => (
             <FacilityCard 
               key={fac.id} 
               facility={fac} 
               onEdit={() => handleOpenForm(fac)}
               onDelete={() => handleDelete(fac.id)}
             />
          ))
        )}
      </div>
    </div>
  );
};

export default FacilityCatalogue;
