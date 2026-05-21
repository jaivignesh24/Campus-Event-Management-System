const API_BASE_URL = 'https://api.campus-events.edu/v1';

export const fetchEvents = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/events`);
    return await response.json();
  } catch (error) {
    console.error('Error fetching events:', error);
    throw error;
  }
};

export const loginUser = async (email, password) => {
  // Mock login
  return { success: true, token: 'mock-jwt-token' };
};
