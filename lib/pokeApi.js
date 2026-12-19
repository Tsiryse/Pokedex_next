const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";

export async function fetchPokemons() {
  const response = await fetch(API_URL);
  const data = await response.json();

  const pokemons = await Promise.all(
    data.results.map((pokemon) => fetch(pokemon.url).then((res) => res.json()))
  );

  return pokemons;
}