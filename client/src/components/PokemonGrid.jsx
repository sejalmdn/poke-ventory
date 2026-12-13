import { useState, useEffect } from "react";
//what do you want to do??
/*
    we have a state pokemons
    in it each entry pokemon is also a state because whenever an entry is updated, the entire thing needs to be rendered

    we need to fetch data for each pokemon so for that we need to call asynchronously fetch
 */
function PokemonCard({ pokemon }) {
    return (
        <div className="pokemon-card">
            <div class="pokemon-img">
                <img src={pokemon.src} />
            </div>
            {pokemon.name}
        </div>
    );
}
export default function PokemonGrid({ pokemons }) {
    const  [data, setData] = useState([]); //{name, img src}
    console.log("called")
    useEffect(() => {
        async function fetchImage(pokemon) {
            return fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
                .then(response => response.json())
                .then(response => response.sprites.front_default)
                .then(response => ({name: pokemon, src: response}))
                .catch(err => console.log(err));
        }

        async function loadAll() {
            const response = await Promise.all(pokemons.map(pokemon => fetchImage(pokemon)));
            setData(response);
        }
        loadAll();
    },[pokemons]);
    console.log(data);
    return (
        <div className="pokemon-grid">
            {data.map(pokemon => <PokemonCard key={pokemon.id} pokemon={pokemon}/>)}
        </div>
    );
}