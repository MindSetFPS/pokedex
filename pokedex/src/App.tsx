import { useEffect, useState } from 'react'
import Search from './components/search';
import { Pokemon } from './Pokedex/pokemon';
import { getPokemonList } from './Pokedex';
import Dropdown from './components/dropdown';
import PokemonCard from './components/pokemon-card';

function App() {
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [isInvertedSearch, setIsInvertedSearch] = useState(false);

  useEffect(() => {
    getPokemonList(150)
      .then(setPokemonList)
      .catch((error) => console.error('Error fetching pokemon:', error))
      .finally(() => setLoading(false));
  }, []);

  const filteredPokemon = pokemonList.filter((pokemon) => {
    const matchesSearch = searchQuery.length > 0 ? pokemon.name.toLowerCase().includes(searchQuery.toLowerCase()) : false;
    const matchesType = selectedTypes.length !== 0 ? pokemon.types.some((type) => selectedTypes.includes(type)) : false;

    if (isInvertedSearch) {
      // In NOT mode, we want Pokemons that don't match the search AND don't match the selected types.
      // If a filter is not active (e.g. empty search), it should not exclude anything based on that filter.
      // Our 'false' default for matchesSearch/matchesType handles this: !false is true (matches).
      return !matchesSearch && !matchesType;
    } else {
      // Normal mode: matches search if search is active, and matches type if types are active.
      const searchPass = searchQuery.length > 0 ? matchesSearch : true;
      const typePass = selectedTypes.length !== 0 ? matchesType : true;
      return searchPass && typePass;
    }
  });

  useEffect(() => {
    console.log('filteredPokemon', filteredPokemon);
  }, [filteredPokemon]);

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '2rem', fontSize: '1.5rem', color: '#6366f1' }}>Loading Pokedex...</div>;
  }

  return (
    <div>
      <h1>Pokedex</h1>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            type="checkbox"
            name="not-operator"
            id="not-operator"
            checked={isInvertedSearch}
            onChange={(e) => setIsInvertedSearch(e.target.checked)}
          />
          <label htmlFor="not-operator" style={{ cursor: 'pointer' }}>Operador NOT (Excluir resultados)</label>
        </div>
        <Search onChange={(e) => setSearchQuery(e.target.value)} />
        <Dropdown selectedTypes={selectedTypes} setSelectedTypes={setSelectedTypes} />
      </header>
      <div className="pokemon-grid">
        {filteredPokemon.map((pokemon) => {
          return <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
          />
        })}
      </div>
    </div>
  )
}

export default App
