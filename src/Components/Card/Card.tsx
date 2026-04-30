import "./Card.css";
import type { Pokemon } from "pokenode-ts";
import { useEffect, useState } from "react";

import { translateTypes, typeMap } from "../../assets/typeLogos";
import { getMove } from "../../Services/PokeService";
import Pill from "../Pill/Pill";

export interface CardProps {
  prop?: string;
  pokemon: Pokemon;
  onRemove?: () => void;
}

export function Card(props: CardProps) {
  const [moveTypeColors, setMoveTypeColors] = useState<
    Array<{ name: string; img: string; color: string }>
  >([]);
  const [typeColors, setTypeColors] = useState<
    Array<{ name: string; img: string; color: string }>
  >([]);
  const getTypeColors = () => {
    return setTypeColors (props.pokemon.types.map(
      (t) => typeMap[translateTypes([t.type.name])[0]],
    ));
  };
  const movetypeColors = async () => {
    const moveColor = await Promise.all(
      props.pokemon.moves.map(
        async (t) =>
          typeMap[translateTypes([(await getMove(t.move.name)).type.name])[0]],
      ),
    );
    setMoveTypeColors(moveColor);
  };

  useEffect(() => {
movetypeColors()
getTypeColors()
  }, [props.pokemon.moves]);
  return (
    <div
      className="Card"
      style={{
        background:
          props.pokemon.types.length === 2
            ? `linear-gradient(180deg, ${typeColors[0]?.color} 0%, rgba(214, 214, 214, 1)  50%,  ${typeColors[1]?.color} 100%)`
            : typeColors[0]?.color,
      }}
    >
      <button className="croos"><span  onClick={props.onRemove}>X</span></button>
      <div className="info-card">
        <img
        src={props.pokemon.sprites.front_default ?? ""}
        alt={props.pokemon.name}
      />
      <h2>{props.pokemon.name}</h2>
      
      </div>
      <div className="types-card">
        {props.pokemon.types.map((type) => (
          <Pill type={type.type.name}></Pill>
        ))}
      </div>
    </div>
  );
}

export default Card;
