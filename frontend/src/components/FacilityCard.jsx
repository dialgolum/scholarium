import React from 'react';

const FacilityCard = ({ facility, onEdit, onDelete }) => {
  const statusColor = 
    facility.status === 'Available' ? '#2ea043' : 
    facility.status === 'Booked' ? '#d29922' : '#f85149';

  return (
    <div className="resource-card glass-panel group">
      <div className="card-header">
        <h3>{facility.name}</h3>
        <span className="status-badge" style={{ backgroundColor: `${statusColor}20`, color: statusColor, border: `1px solid ${statusColor}50` }}>
          {facility.status}
        </span>
      </div>
      <div className="card-body">
        <p className="type-label">Type: <span>{facility.type}</span></p>
        {facility.capacity && <p className="capacity-label">Capacity: <span>{facility.capacity} people</span></p>}
      </div>
      
      <div className="card-actions">
        <button onClick={onEdit} className="edit-btn">Edit</button>
        <button onClick={onDelete} className="delete-btn">Delete</button>
      </div>
    </div>
  );
};

export default FacilityCard;
