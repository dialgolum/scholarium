import React, { useState, useEffect } from 'react';
import { fetchFacilities, createFacility } from '../services/api';
import FacilityCard from './FacilityCard';

const FacilityCatalogue = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFacilities();
  }, []);

  const loadFacilities = async () => {
    try {
      const data = await fetchFacilities();
      setFacilities(data);
    } catch (error) {
      console.error("Failed to load facilities", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMockData = async () => {
    const types = ['Projector', 'Lecture Hall', 'Computer Lab', 'Microphone'];
    const statuses = ['Available', 'Booked', 'Maintenance'];
    
    const mockData = {
      name: `Facility ${Math.floor(Math.random() * 1000)}`,
      type: types[Math.floor(Math.random() * types.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      capacity: Math.random() > 0.5 ? 50 + Math.floor(Math.random() * 150) : null
    };
    await createFacility(mockData);
    loadFacilities();
  };

  if (loading) return <div className="loading">Initializing Hub Systems...</div>;

  return (
    <div className="catalogue-container">
      <div className="catalogue-header">
        <h2>Facilities & Assets</h2>
        <button onClick={handleAddMockData} className="add-btn">+ Add Mock Facility</button>
      </div>
      <div className="resource-grid">
        {facilities.length === 0 ? (
          <div className="empty-state glass-panel">No facilities found. DatabaseSeeder should have added some!</div>
        ) : (
          facilities.map(fac => <FacilityCard key={fac.id} facility={fac} />)
        )}
      </div>
    </div>
  );
};

export default FacilityCatalogue;
