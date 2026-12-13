import { useState, useEffect } from "react";
import Header from "../components/Header"
import PokemonGrid from "../components/PokemonGrid";
import { Link } from "react-router";

function Types({ data }) {
    return data.map(type => 
        <fieldset key={type.id} className="Pokemon">
            <legend className={`pokemon-type ${type.type.toLowerCase()}`}>{type.type.toUpperCase()}</legend>
            {/* {console.log("callingPokemonGrid")} */}
            <PokemonGrid pokemons={type.pokemons}/>
        </fieldset>
    );
}
export default function Pokemon() {
    //api/pokemons is returning an array of objects with each object having its own type
    const  [data, setData] = useState([]);
    
    useEffect(() => {
        fetch("/api/pokemons")
            .then(response => response.json())
            .then(response => setData(response.types));
    }, []);

    return (
        <main>
            <header>
                <div>
                    <h1>Pokemons</h1>
                </div>
                <div className="buttons">
                    <Link to="/pokemons/add">+ Add more pokemons</Link>
                </div> 
            </header>
            <div className="data">
                <div>
                    <Types data={data}/>
                </div>
            </div>
            
        </main>
    )
}