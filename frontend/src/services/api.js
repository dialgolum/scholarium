export const API_BASE_URL = 'http://localhost:8080/api';

export const fetchFacilities = async () => {
  const response = await fetch(`${API_BASE_URL}/facilities`);
  if (!response.ok) throw new Error('Failed to fetch facilities');
  return response.json();
};

export const createFacility = async (facility) => {
  const response = await fetch(`${API_BASE_URL}/facilities`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(facility),
  });
  if (!response.ok) throw new Error('Failed to create facility');
  return response.json();
};

export const updateFacility = async (id, facility) => {
  const response = await fetch(`${API_BASE_URL}/facilities/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(facility),
  });
  if (!response.ok) throw new Error('Failed to update facility');
  return response.json();
};

export const deleteFacility = async (id) => {
  const response = await fetch(`${API_BASE_URL}/facilities/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Failed to delete facility');
};
