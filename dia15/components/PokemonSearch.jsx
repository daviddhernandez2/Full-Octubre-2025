import { useEffect, useRef, useState } from 'react'
import './PokemonSearch.css'

export default function PokemonSearch() {
  const [inputValue, setInputValue] = useState('')
  const [searchName, setSearchName] = useState('')
  const [pokemon, setPokemon] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [hasStarted, setHasStarted] = useState(false)

  const audioRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)

  // Cuando cambia de Pokémon, paramos el audio y reseteamos
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    setIsPlaying(false)
  }, [pokemon?.cry])

  useEffect(() => {
    if (!searchName) return

    const fetchPokemon = async () => {
      try {
        setLoading(true)
        setError('')
        setPokemon(null)

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${searchName.toLowerCase()}`
        )

        if (!response.ok) {
          throw new Error('No se encontró el Pokémon')
        }

        const data = await response.json()
        const mappedPokemon = {
          name: data.name,
          image: data.sprites.front_default,
          weight: data.weight,
          types: data.types.map((t) => t.type.name),
          height: data.height,
          baseExperience: data.base_experience,
          cry: data.cries?.latest || data.cries?.legacy || ''
        }

        setPokemon(mappedPokemon)
      } catch (err) {
        setError(err.message || 'Ha ocurrido un error')
      } finally {
        setLoading(false)
      }
    }

    fetchPokemon()
  }, [searchName])

  const handleSearch = () => {
    const trimmed = inputValue.trim()
    if (!trimmed) {
      setError('Por favor, escribe el nombre de un Pokémon.')
      setPokemon(null)
      return
    }
    setSearchName(trimmed)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') handleSearch()
  }

  const handlePlayCry = () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
      audioRef.current.onended = () => setIsPlaying(false)
    }
  }

  return (
    <section className="pokedex">
      <div className="pokedex-shell">
        {/* BARRA SUPERIOR */}
        <div className="pokedex-top-bar">
          <div className="pokedex-lights">
            <span className="pokedex-light pokedex-light-main" />
            <span className="pokedex-light pokedex-light-red" />
            <span className="pokedex-light pokedex-light-yellow" />
            <span className="pokedex-light pokedex-light-green" />
          </div>
        </div>

        {/* CUERPO */}
        <div className="pokedex-body">
          {/* PANTALLA */}
          <div className="pokedex-screen">
            {!hasStarted ? (
              <div className="intro-screen">
                <h2 className="intro-title">Pokédex React</h2>
                <p className="intro-subtitle">
                  Proyecto Día 15 – useEffect + Fetch
                </p>
                <button
                  className="intro-button"
                  onClick={() => setHasStarted(true)}
                >
                  START
                </button>
                <p className="intro-hint">
                  Consejo: prueba con nombres como <strong>pikachu</strong>,{' '}
                  <strong>charizard</strong> o <strong>bulbasaur</strong>.
                </p>
              </div>
            ) : (
              <>
                {loading && (
                  <p className="loading">
                    🔄 Escaneando datos del Pokémon...
                  </p>
                )}

                {error && !loading && (
                  <p className="error">❌ {error}</p>
                )}

                {!loading && !error && !pokemon && (
                  <p className="pokedex-placeholder">
                    Escribe un nombre y pulsa “Buscar”
                  </p>
                )}

                {pokemon && !loading && !error && (
                  <article className="pokemon-card">
                    <div className="pokemon-card-header">
                      <div className="pokemon-avatar">
                        {pokemon.image && (
                          <img src={pokemon.image} alt={pokemon.name} />
                        )}
                      </div>
                      <div className="pokemon-main-info">
                        <p className="pokemon-id">#{pokemon.name.slice(0, 3).toUpperCase()}</p>
                        <h2 className="pokemon-name">{pokemon.name}</h2>
                        <div className="pokemon-types">
                          {pokemon.types.map((type) => (
                            <span key={type} className="type-pill">
                              {type}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pokemon-stats-grid">
                      <div className="stat-card">
                        <span className="stat-label">Peso</span>
                        <span className="stat-value">{pokemon.weight}</span>
                      </div>
                      <div className="stat-card">
                        <span className="stat-label">Altura</span>
                        <span className="stat-value">{pokemon.height}</span>
                      </div>
                      <div className="stat-card">
                        <span className="stat-label">Experiencia base</span>
                        <span className="stat-value">
                          {pokemon.baseExperience}
                        </span>
                      </div>
                    </div>

                    {pokemon.cry && (
                      <div className="pokemon-cry">
                        <button
                          className={`cry-button ${
                            isPlaying ? 'cry-button-playing' : ''
                          }`}
                          onClick={handlePlayCry}
                        >
                          <span className="cry-button-icon">
                            {isPlaying ? '❚❚' : '▶'}
                          </span>
                          <span className="cry-button-label">
                            {isPlaying ? 'Reproduciendo grito' : 'Escuchar grito'}
                          </span>
                        </button>
                        <audio ref={audioRef} src={pokemon.cry} />
                      </div>
                    )}
                  </article>
                )}
              </>
            )}
          </div>

          {/* CONTROLES */}
          <div className="pokedex-controls">
            <div className="search-box">
              <label htmlFor="pokemon-input" className="label">
                Nombre del Pokémon
              </label>

              <input
                id="pokemon-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="pikachu, charizard..."
                className="input"
                disabled={!hasStarted}
              />

              <button
                onClick={handleSearch}
                className="button"
                disabled={!hasStarted}
              >
                Buscar
              </button>
            </div>

            {!hasStarted && (
              <p className="controls-hint">
                Pulsa <strong>START</strong> en la pantalla para activar la Pokédex.
              </p>
            )}

            {/* BOTONES DECORATIVOS */}
            <div className="pokedex-buttons-row">
              <button className="pokedex-btn pokedex-btn-blue" type="button" disabled />
              <button className="pokedex-btn pokedex-btn-green" type="button" disabled />
              <button className="pokedex-btn pokedex-btn-orange" type="button" disabled />
            </div>

            <div className="pokedex-grill" />
          </div>
        </div>
      </div>
    </section>
  )
}