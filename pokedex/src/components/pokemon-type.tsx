
const TYPE_COLORS: { [key: string]: string } = {
    normal: '#A8A77A',
    fire: '#EE8130',
    water: '#6390F0',
    electric: '#F7D02C',
    grass: '#7AC74C',
    ice: '#96D9D6',
    fighting: '#C22E28',
    poison: '#A33EA1',
    ground: '#E2BF65',
    flying: '#A98FF3',
    psychic: '#F95587',
    bug: '#A6B91A',
    rock: '#B6A136',
    ghost: '#735797',
    dragon: '#6F35FC',
    steel: '#B7B7CE',
    fairy: '#D685AD',
    dark: '#705746',
};

interface PokemonTypeProps {
    type: string;
}

export default function PokemonType({ type }: PokemonTypeProps) {
    const backgroundColor = TYPE_COLORS[type.toLowerCase()] || '#777';

    return (
        <span
            className="pixelify-sans-400"
            style={{
                backgroundColor,
                color: '#fff',
                padding: '0.2rem 0.6rem',
                borderRadius: '6px',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                display: 'inline-block',
                margin: '0.2rem',
                boxShadow: `0 2px 4px ${backgroundColor}44`,
                textShadow: '1px 1px 2px rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.1)'
            }}
        >
            {type}
        </span>
    );
}
