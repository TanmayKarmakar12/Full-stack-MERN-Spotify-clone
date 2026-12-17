import axios from 'axios';

const api = axios.create({
  baseURL: 'https://full-stack-mern-spotify-clone.onrender.com/api',
  withCredentials: true, 
});

export default api;
