import PokemonCard from "../components/PokemonCard";
import { fetchPokemons } from "../lib/pokeApi";

export default async function Home() {
  const pokemons = await fetchPokemons();

  return (
    <main>
      <header>
        <h1>Pokedex</h1>
      </header>
      <section className="grid">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} />
        ))}
      </section>
    </main>
  );
}