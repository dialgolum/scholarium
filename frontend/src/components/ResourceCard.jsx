import React from 'react';

const ResourceCard = ({ resource }) => {
  const statusColor = 
    resource.status === 'Available' ? '#2ea043' : 
    resource.status === 'Booked' ? '#d29922' : '#f85149';

  return (
    <div className="resource-card glass-panel group">
      <div className="card-header">
        <h3>{resource.name}</h3>
        <span className="status-badge" style={{ backgroundColor: `${statusColor}20`, color: statusColor, border: `1px solid ${statusColor}50` }}>
          {resource.status}
        </span>
      </div>
      <div className="card-body">
        <p className="type-label">Type: <span>{resource.type}</span></p>
        {resource.capacity && <p className="capacity-label">Capacity: <span>{resource.capacity} people</span></p>}
      </div>
    </div>
  );
};

export default ResourceCard;
