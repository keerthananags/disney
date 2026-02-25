import axios from "axios";

const api = axios.create({
  baseURL: "138a95a4db8a36bdf92b25fca1e02688",
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timeout. Please check your connection.');
    }
    if (error.response?.status === 404) {
      throw new Error('Pokemon not found.');
    }
    if (error.response?.status >= 500) {
      throw new Error('Server error. Please try again later.');
    }
    if (!navigator.onLine) {
      throw new Error('You are offline. Please check your internet connection.');
    }
    throw new Error(error.message || 'Failed to fetch data. Please try again.');
  }
);

export const fetchPokemonList = async () => {
  try {
    const res = await api.get("/pokemon?limit=24");
    return res.data.results;
  } catch (error) {
    console.error('Error fetching pokemon list:', error);
    throw error;
  }
};

export const fetchPokemonDetails = async (name) => {
  if (!name || typeof name !== 'string') {
    throw new Error('Invalid pokemon name provided.');
  }
  
  try {
    const res = await api.get(`/pokemon/${name.toLowerCase().trim()}`);
    return res.data;
  } catch (error) {
    console.error(`Error fetching pokemon details for ${name}:`, error);
    throw error;
  }
};