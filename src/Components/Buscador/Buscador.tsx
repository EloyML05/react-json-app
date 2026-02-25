import "./Buscador.css";
import PokeBuilderLogo from "../../assets/PokeBuilderLogo.png";
import { getPokemonMemoized, getPokemons } from "../../Services/PokeService";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import zod from "zod";
import type { NamedAPIResource, Pokemon } from "pokenode-ts";
import PokemonSerchCard from "../PokemonSerchCard/PokemonSerchCard";

const pokemonNameSchema = zod.object({
  pokemonName: zod
    .string()
    .min(2, "El nombre del pokemon debe tener al menos un caracter"),
});
getPokemonMemoized();

export function Buscador() {
  const [pokes, setPokes] = useState<NamedAPIResource[]>([]);
  const [pokeTeam, setPokeTeam] = useState<Pokemon[]>([]);

  const { register,resetField  } = useForm({
    resolver: zodResolver(pokemonNameSchema),
  });

  const searchPokemon = async (value: string) => {
    if (value.length === 0) setPokes([]);

    if (!value || value.length < 2) return;

    const results = await getPokemons(value);

    setPokes(results);
  };
const handlePokemonClick = (pokemon: Pokemon) => {
    setPokeTeam((pokeTeam) => [...pokeTeam, pokemon]);
    resetField("pokemonName");
    searchPokemon('');
  };
  return (
    <div className={"Buscador"}>
      <img
        src={PokeBuilderLogo}
        title="PokeBuilderLogo"
        alt="PokeBuilderLogo"
        className="PokeBuilderLogo"></img>
      <div>
        <input
          type="text"
          {...register("pokemonName")}
          onChange={(e) => searchPokemon(e.target.value)}
        />
      </div>
      <div className="resultsContainer">
        <div className="results">
          {pokes.map((pokemon) => (
            <PokemonSerchCard
              pokemonName={pokemon.name}
              key={pokemon.name}
              onClick={handlePokemonClick}
            />
          ))}
        </div>
        <div>
          {pokeTeam.map((pokemon) => (
            <PokemonSerchCard pokemonName={pokemon.name}  onClick={() => handlePokemonClick} />
          ))}
        </div>
      </div>
    </div>
  );
}
