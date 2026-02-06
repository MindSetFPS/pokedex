import { useState, useRef } from "react";
import { Pokemon } from "../Pokedex/pokemon";
import PokemonType from "./pokemon-type";

export default function PokemonCard({ pokemon, should_render = true }: { pokemon: Pokemon, should_render?: boolean }) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [rotate, setRotate] = useState({ x: 0, y: 0 });
    const [mousePos, setMousePos] = useState({ x: 50, y: 50 });
    const [isHovering, setIsHovering] = useState(false);

    if (!should_render) {
        return null;
    }

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const card = cardRef.current;
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;

        // Calculate percentage position for the shine effect
        const percentX = (x / rect.width) * 100;
        const percentY = (y / rect.height) * 100;

        setRotate({ x: rotateX, y: rotateY });
        setMousePos({ x: percentX, y: percentY });
    };

    const handleMouseEnter = () => setIsHovering(true);
    const handleMouseLeave = () => {
        setIsHovering(false);
        setRotate({ x: 0, y: 0 });
    };

    return (
        <div
            ref={cardRef}
            className="pokemon-card pixelify-sans-400"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                transform: isHovering
                    ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.05, 1.05, 1.05)`
                    : 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
                transition: isHovering ? 'none' : 'transform 0.5s ease',
                transformStyle: 'preserve-3d',
                overflow: 'hidden',
            }}
        >
            {/* Holographic shine overlay - sweeping beam */}
            {/* <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(${rotate.y + 135}deg, 
                        transparent 0%, 
                        transparent 40%,
                        rgba(255, 255, 255, 0.9) 50%,
                        transparent 60%,
                        transparent 100%)`,
                    backgroundSize: '300% 300%',
                    backgroundPosition: `${50 + rotate.y * 5}% ${50 - rotate.x * 5}%`,
                    opacity: isHovering ? 0.5 : 0,
                    transition: 'opacity 0.3s ease',
                    pointerEvents: 'none',
                    borderRadius: '16px',
                    mixBlendMode: 'overlay',
                    transform: 'translateZ(75px)',
                    zIndex: 10,
                }}
            /> */}

            {/* Rainbow beam effect */}
            <div
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `linear-gradient(${(mousePos.x + mousePos.y) * 1.5}deg,
                        rgba(255, 0, 255, 0.15),
                        rgba(0, 255, 255, 0.15),
                        rgba(255, 255, 0, 0.15))`,
                    opacity: isHovering ? 0.6 : 0,
                    transition: 'opacity 0.3s ease',
                    pointerEvents: 'none',
                    borderRadius: '16px',
                    mixBlendMode: 'color-dodge',
                    transform: 'translateZ(70px)',
                    zIndex: 9,
                }}
            />

            <div style={{ transform: 'translateZ(50px)', pointerEvents: 'none', position: 'relative' }}>
                {pokemon.image && (
                    <img
                        src={pokemon.image}
                        alt={pokemon.name}
                        style={{
                            filter: 'drop-shadow(0 15px 30px rgba(0,0,0,0.4))',
                            maxWidth: '100%',
                            height: 'auto',
                        }}
                    />
                )}
                <p>{pokemon.name}</p>
                <p>#{pokemon.id.toString().padStart(3, '0')}</p>
                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '4px' }}>
                    {pokemon.types.map((type) => (
                        <PokemonType key={type} type={type} />
                    ))}
                </div>
            </div>
        </div>
    )
}