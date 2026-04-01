export const API_BASE_URL = 'http://localhost:8080/api';

export const fetchResources = async () => {
  const response = await fetch(`${API_BASE_URL}/resources`);
  if (!response.ok) {
    throw new Error('Failed to fetch resources');
  }
  return response.json();
};

export const createResource = async (resource) => {
  const response = await fetch(`${API_BASE_URL}/resources`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(resource),
  });
  if (!response.ok) {
    throw new Error('Failed to create resource');
  }
  return response.json();
};
