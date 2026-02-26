import type { Pokemon } from "pokenode-ts";
import { useEffect, useState } from "react";

import { translateTypes, typeMap } from "../../assets/typeLogos";
import { getMove } from "../../Services/PokeService";
import Pill from "../Pill/Pill";


export interface CardProps {
  prop?: string;
  pokemon:Pokemon;
}

export  function Card(props: CardProps) {
  const [typeColors, setMoveTypeColors] = useState<{move:Array<{ name: string; img: string; color: string }>, type:Array<{ name: string; img: string; color: string }>}>({move: [], type: []});

  const moveTypeColors = async () => {
      const moveColor = await Promise.all(
        props.pokemon.moves.map(async t => typeMap[translateTypes([(await getMove(t.move.name)).type.name])[0]])
      );
     const typeColor =  ...typeColors: { type: any; }.type
        setMoveTypeColors({move:moveColor, type:typeColors.type});  }

    };
       const typeColor = ()={ props.pokemon.types.map( t => typeMap[translateTypes([t.type.name])[0]])}
  useEffect(() => {
      moveTypeColors();
  }, [props.pokemon.moves]);
  console.log(typeColors);
  
return( <div 
  className="Card" 
  style={{ 
    background: props.pokemon.types.length === 2
      ? `linear-gradient(135deg, ${typeColors.type[0]?.color} 0%, ${typeColors.type[1]?.color} 100%)`
      : typeColors.type[0]?.color
  }}
>
    <h1>{props.pokemon.name}</h1>
    <img src={props.pokemon.sprites.front_default ?? ""} alt={props.pokemon.name} />
    <div className="types">
      {props.pokemon.types.map((type) => (
        <Pill type={type.type.name}></Pill>
      ))}
    </div>
  </div>
);
}

export default Card;
