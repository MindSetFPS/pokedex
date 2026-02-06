// get pokemon from pokeapi

import { Pokemon } from "./pokemon";

export async function getPokemonList(limit: number = 20): Promise<Pokemon[]> {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    const data = await response.json();

    const pokemonPromises = data.results.map(async (p: any) => {
        const id = parseInt(p.url.split('/').filter(Boolean).pop() || '0');
        return await Pokemon.fromId(id);
    });

    return await Promise.all(pokemonPromises);
}

export async function getPokemon(id: number): Promise<Pokemon> {
    return await Pokemon.fromId(id);
}