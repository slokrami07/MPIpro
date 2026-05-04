import axios from 'axios';

const api = axios.create({
  baseURL: 'http://172.17.200.167:5000',
  headers: {
    'Content-Type': 'application/json'
  }
});

export const finishGame = async (ticketsWon, gameSessionId) => {
  try {
    const response = await api.post('/api/game/finish', { ticketsWon, gameSessionId });
    return { data: response.data, error: null };
  } catch (error) {
    return { data: null, error: error.response?.data?.error || error.message };
  }
};

export const claimTickets = async (token) => {
  try {
    const response = await api.get(`/api/ticket/claim/${token}`);
    return { data: response.data, error: null };
  } catch (error) {
    return { data: null, error: error.response?.data?.error || error.message };
  }
};

export const markViewed = async (token) => {
  try {
    const response = await api.post(`/api/ticket/mark-viewed/${token}`);
    return { data: response.data, error: null };
  } catch (error) {
    return { data: null, error: error.message };
  }
};
