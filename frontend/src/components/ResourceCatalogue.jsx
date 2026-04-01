import React, { useState, useEffect } from 'react';
import { fetchResources, createResource } from '../services/api';
import ResourceCard from './ResourceCard';

const ResourceCatalogue = () => {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResources();
  }, []);

  const loadResources = async () => {
    try {
      const data = await fetchResources();
      setResources(data);
    } catch (error) {
      console.error("Failed to load resources", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMockData = async () => {
    const types = ['Projector', 'Lecture Hall', 'Computer Lab', 'Microphone'];
    const statuses = ['Available', 'Booked', 'Maintenance'];
    
    const mockData = {
      name: `Resource ${Math.floor(Math.random() * 1000)}`,
      type: types[Math.floor(Math.random() * types.length)],
      status: statuses[Math.floor(Math.random() * statuses.length)],
      capacity: Math.random() > 0.5 ? 50 + Math.floor(Math.random() * 150) : null
    };
    await createResource(mockData);
    loadResources();
  };

  if (loading) return <div className="loading">Initializing Hub Systems...</div>;

  return (
    <div className="catalogue-container">
      <div className="catalogue-header">
        <h2>Facilities & Assets</h2>
        <button onClick={handleAddMockData} className="add-btn">+ Add Mock Resource</button>
      </div>
      <div className="resource-grid">
        {resources.length === 0 ? (
          <div className="empty-state glass-panel">No resources found. Add a mock resource to test the system!</div>
        ) : (
          resources.map(res => <ResourceCard key={res.id} resource={res} />)
        )}
      </div>
    </div>
  );
};

export default ResourceCatalogue;
