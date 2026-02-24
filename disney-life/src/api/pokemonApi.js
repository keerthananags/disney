import axios from "axios";

const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

export const fetchPokemonList = async () => {
  const res = await api.get("/pokemon?limit=24");
  return res.data.results;
};

export const fetchPokemonDetails = async (name) => {
  const res = await api.get(`/pokemon/${name}`);
  return res.data;
};