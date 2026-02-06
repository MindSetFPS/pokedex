// fetches https://pokeapi.co/api/v2/type
// returns an array of pokemon types

export default async function getPokemonTypes(): Promise<string[]> {
    const pokemonTypes: string[] = []
    const types = await fetch('https://pokeapi.co/api/v2/type')
    const data = await types.json()
    data.results.forEach((result: any) => {
        pokemonTypes.push(result.name)
    })
    return pokemonTypes
}
