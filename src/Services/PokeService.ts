import { MainClient, type NamedAPIResourceList } from 'pokenode-ts';
const api = new MainClient();

export function getPokemons(pokemonName: string) {
    return getPokemonMemoized().then((data: NamedAPIResourceList) => data.results.filter((pokemon) => pokemon.name.startsWith(pokemonName)));
};
export const getPokemonMemoized = (() => {
    let pokemonCache: NamedAPIResourceList = { results: [], count: 0, next: "", previous: "" };
    return async () => {
        if (pokemonCache.results.length === 0) {
            const data = await api.pokemon.listPokemons(0, 1300);
            pokemonCache = data;
            console.log(pokemonCache);

        }
        return pokemonCache;
    };
})();

export function getPokemon(pokemonName: string) {
    return api.pokemon.getPokemonByName(pokemonName);
};
export function getMove(moveName: string) {
    return api.move.getMoveByName(moveName);
}