import './App.css'
import PokemonSearch from '../components/PokemonSearch.jsx'

function App() {
  return (
    <main style={{ minHeight: '100vh', background: '#0f172a', color: 'white', padding: '40px' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '24px' }}>
        Día 15 – useEffect + Fetch (Pokédex)
      </h1>
      <PokemonSearch />
    </main>
  )
}

export default App