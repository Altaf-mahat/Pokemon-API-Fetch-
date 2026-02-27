import React from 'react'
import "./index.css"
import { useEffect } from 'react'
import { useState } from 'react'
import PokemonCard from './PokemonCard'

const Pokemon = () => {

    const [pokemon, setPokemon] = useState([])
    const [loading, setLoading] = useState(true)

    const [error, setError] = useState(null)
    const API = "https://pokeapi.co/api/v2/pokemon?limit=30"

    const fetchPokemon = async () => {
        try {
            const res = await fetch(API)
            const data = await res.json()
            

            const detailPockemon = data.results.map(async(curPokemon) =>{
                const res = await fetch(curPokemon.url)
                const data = await res.json()
                return data            
            })

            const detailResponse = await Promise.all(detailPockemon)
            console.log(detailResponse);
            setPokemon(detailResponse)
            setLoading(false)
            
        } catch (error) {
            console.log(error);
            setLoading(false)
            setError(error)
        }
    }

    useEffect(() => {
        fetchPokemon()
    },[])

    
    if(loading){
        return <div>
            <h1>Loading...</h1>
        </div>
    }
  return (
    <>
      <section className="container">
        <header>
            <h1>Lets Catch Pockemon</h1>
        </header>
        <div className='pokemon-search'>
            <input type="text" placeholder='Search Pokemon' className='search-input'  />
        </div>
        <div>
            <ul className="cards">
                {
                    pokemon.map((curPokemon) => {
                        return <PokemonCard key={curPokemon.id}  pokemonData={curPokemon}/>
                    })}
                
            </ul>
        </div>
      </section>
    </>
  )
}

export default Pokemon
