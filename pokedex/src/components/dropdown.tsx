import getPokemonTypes from "../Pokedex/pokemon-types"
import { useEffect, useState } from "react"

/*

A component that fetches and saves pokemon types from the API,
and then displays a dropdown with the types.

If a type is selected, it is added to the selectedTypes array, and removed from the dropdown.
If a type is removed, it is removed from the selectedTypes array, and added back to the dropdown.

*/
export default function Dropdown({
    setSelectedTypes,
    selectedTypes
}: {
    setSelectedTypes: (types: string[]) => void,
    selectedTypes: string[]
}) {
    const [PokemonTypes, setPokemonTypes] = useState<string[]>([])

    useEffect(() => {
        getPokemonTypes().then((fetchedTypes) => {
            setPokemonTypes(fetchedTypes)
        })
    }, [])

    return (
        <div>
            <select
                value=""
                onChange={(e) => {
                    setSelectedTypes([...selectedTypes, e.target.value]);
                }}
            >
                <option value="" disabled>Select type</option>
                {PokemonTypes
                    .filter(type => !selectedTypes.includes(type))
                    .map((type) => (
                        <option key={type} value={type}>{type}</option>
                    ))
                }
            </select>
            <span>
                {selectedTypes.map((type) => (
                    <span key={type}>
                        {type}
                        <button onClick={() => setSelectedTypes(selectedTypes.filter(t => t !== type))}>x</button>
                    </span>
                ))}
            </span>
        </div>
    )
}