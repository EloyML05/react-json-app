interface typeLogos {
  name: string;
  img: string;
  color: string;
}
export const typeLogos: typeLogos[] = [
  {
    name: "Normal",
    img: "https://archives.bulbagarden.net/media/upload/thumb/a/ae/Normal_icon.png/20px-Normal_icon.png",
    color: "#9fa19f",
  },
  {
    name: "Fuego",
    img: "https://archives.bulbagarden.net/media/upload/thumb/5/5e/Fire_icon.png/20px-Fire_icon.png",
    color: "#e62829",
  },
  {
    name: "Agua",
    img: "https://archives.bulbagarden.net/media/upload/thumb/7/7f/Water_icon.png/20px-Water_icon.png",
    color: "#2980EF",
  },
  {
    name: "Planta",
    img: "https://archives.bulbagarden.net/media/upload/thumb/c/cb/Grass_icon.png/20px-Grass_icon.png",
    color: "#3FA129",
  },
  {
    name: "Electrico",
    img: "https://archives.bulbagarden.net/media/upload/thumb/a/af/Electric_icon.png/20px-Electric_icon.png",
    color: "#FAC000",
  },
  {
    name: "Hielo",
    img: "https://archives.bulbagarden.net/media/upload/thumb/8/83/Ice_icon.png/20px-Ice_icon.png",
    color: "#3DCEF3",
  },
  {
    name: "Lucha",
    img: "https://archives.bulbagarden.net/media/upload/thumb/7/7d/Fighting_icon.png/20px-Fighting_icon.png",
    color: "#FF8000",
  },
  {
    name: "Veneno",
    img: "https://archives.bulbagarden.net/media/upload/thumb/8/84/Poison_icon.png/20px-Poison_icon.png",
    color: "#9141CB",
  },
  {
    name: "Tierra",
    img: "https://archives.bulbagarden.net/media/upload/thumb/5/58/Ground_icon.png/20px-Ground_icon.png",
    color: "#915121",
  },
  {
    name: "Volador",
    img: "https://archives.bulbagarden.net/media/upload/thumb/f/f0/Flying_icon.png/20px-Flying_icon.png",
    color: "#81B9EF",
  },
  {
    name: "Psiquico",
    img: "https://archives.bulbagarden.net/media/upload/thumb/a/a6/Psychic_icon.png/20px-Psychic_icon.png",
    color: "#EF4179",
  },
  {
    name: "Bicho",
    img: "https://archives.bulbagarden.net/media/upload/thumb/7/79/Bug_icon.png/20px-Bug_icon.png",
    color: "#91A119",
  },
  {
    name: "Roca",
    img: "https://archives.bulbagarden.net/media/upload/thumb/f/ff/Rock_icon.png/20px-Rock_icon.png",
    color: "#AFA981",
  },
  {
    name: "Fantasma",
    img: "https://archives.bulbagarden.net/media/upload/thumb/8/82/Ghost_icon.png/20px-Ghost_icon.png",
    color: "#704170",
  },
  {
    name: "Dragon",
    img: "https://archives.bulbagarden.net/media/upload/thumb/9/91/Dragon_icon.png/20px-Dragon_icon.png",
    color: "#5060E1",
  },
  {
    name: "Acero",
    img: "https://archives.bulbagarden.net/media/upload/thumb/b/b8/Steel_icon.png/20px-Steel_icon.png",
    color: "#60A1B8",
  },
  {
    name: "Siniestro",
    img: "https://archives.bulbagarden.net/media/upload/thumb/3/33/Dark_icon.png/20px-Dark_icon.png",
    color: "#624D4E",
  },
  {
    name: "Hada",
    img: "https://archives.bulbagarden.net/media/upload/thumb/5/5a/Fairy_icon.png/20px-Fairy_icon.png",
    color: "#EF70EF",
  },
];
const englishToSpanish: Record<string, string> = {
  normal: "Normal",
  fire: "Fuego",
  water: "Agua",
  grass: "Planta",
  electric: "Electrico",
  ice: "Hielo",
  fighting: "Lucha",
  poison: "Veneno",
  ground: "Tierra",
  flying: "Volador",
  psychic: "Psiquico",
  bug: "Bicho",
  rock: "Roca",
  ghost: "Fantasma",
  dragon: "Dragon",
  steel: "Acero",
  dark: "Siniestro",
  fairy: "Hada",
};
export function translateTypes(types: string[]): string[] {
  return types.map((type) => englishToSpanish[type] ?? type);
}
export const typeMap: Record<string, { name: string; img: string; color: string }> =
  Object.fromEntries(
    typeLogos.map((t) => [t.name, { name: t.name, img: t.img, color: t.color }])
  );