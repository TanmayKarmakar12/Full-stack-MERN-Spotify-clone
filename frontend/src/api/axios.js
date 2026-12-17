import axios from 'axios';

const api = axios.create({
  baseURL: 'https://full-stack-mern-spotify-clone.vercel.app/api',
  withCredentials: true, 
});

export default api;
