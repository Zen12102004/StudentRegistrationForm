import axios from 'axios';

// Set the base URL to your backend server
const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const registerUser = (userData) => API.post('/auth/register', userData);
export const getStudentStats = () => API.get('/auth/student-stats');