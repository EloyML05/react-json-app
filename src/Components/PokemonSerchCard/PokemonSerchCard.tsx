import "./PokemonSerchCard.css";
import { useEffect, useState } from "react";
import { getPokemon } from "../../Services/PokeService";
import type { Pokemon } from "pokenode-ts";
import Pill from "../Pill/Pill";
interface PokemonSerchCardProps {
  pokemonName: string;
  onClick?: (pokemon: Pokemon) => void;
}
export function PokemonSerchCard(PokemonSerchCardProps: PokemonSerchCardProps) {
  const [pokemon, setPokemon] = useState<Pokemon>();

  useEffect(() => {
    getPokemon(PokemonSerchCardProps.pokemonName).then((pokemon) =>
      setPokemon(pokemon),
    );
  }, [PokemonSerchCardProps.pokemonName]);

  if (!pokemon) return null;

  return (
    <div
      className="PokemonSerchCard"
      onClick={() => PokemonSerchCardProps.onClick?.(pokemon)}>
      <img src={pokemon.sprites.front_default ?? ""} alt={pokemon.name} />
      <p>{pokemon.name}</p>
      <div className="types">
        {pokemon.types.map((type) => (
         <Pill type={type.type.name}></Pill>
        ))}
      </div>
    </div>
  );
}
export default PokemonSerchCard;
