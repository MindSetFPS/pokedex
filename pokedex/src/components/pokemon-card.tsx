import { Pokemon } from "../Pokedex/pokemon";
import PokemonType from "./pokemon-type";

export default function PokemonCard({ pokemon, should_render = true }: { pokemon: Pokemon, should_render?: boolean }) {
    if (!should_render) {
        return null;
    }
    return (
        <div key={pokemon.id} className="pokemon-card pixelify-sans-400">
            {pokemon.image && <img src={pokemon.image} alt={pokemon.name} />}
            <p>{pokemon.name}</p>
            <p>#{pokemon.id.toString().padStart(3, '0')}</p>
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '4px' }}>
                {pokemon.types.map((type) => (
                    <PokemonType key={type} type={type} />
                ))}
            </div>
        </div>
    )
}