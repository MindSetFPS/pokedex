interface PokemonData {
    id: number;
    name: string;
    types: { type: { name: string } }[];
    sprites: { front_default: string };
}

export class Pokemon {
    id: number;
    name: string = "";
    types: string[] = [];
    image: string | undefined = undefined;

    constructor(id: number) {
        this.id = id;
    }

    async load(): Promise<void> {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${this.id}`);
        const data: PokemonData = await response.json();
        this.name = data.name;
        this.types = data.types.map(t => t.type.name);
        this.image = data.sprites.front_default;
    }

    static async fromId(id: number): Promise<Pokemon> {
        const pokemon = new Pokemon(id);
        await pokemon.load();
        return pokemon;
    }
}