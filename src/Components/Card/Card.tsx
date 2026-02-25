import React from "react";


export interface CardProps {
  prop?: string;
}

export function Card({ prop = "default value" }: CardProps) {}

export default Card;
