import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import PokemonGrid from "../components/PokemonGrid";

export default function TrainersPokemon(){
    const params = useParams();
    const trainer_id = params.trainer_id;
    const [name, setName] = useState(null);
    const [pokemons, setPokemons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        fetch(`/api/${trainer_id}/pokemons`)
        .then(response => response.json())
        .then(response => {
            setName(response.name);
            setPokemons(response.pokemons);
            return;
        })
        .catch(err => setError(err))
        .finally(setLoading(false));
    }, []);
    
    return (
        <main>
            <header>
                <div>
                    <h1>{name}</h1>
                </div>

                <div className="buttons">
                    <Link to={`/trainer/${trainer_id}/pokemons/add`}>+ Add Pokemon</Link>
                </div>
            </header>
            <div className="data">
                <div>
                    {pokemons.length} pokemons regsitered!
                </div>
            </div>
            <PokemonGrid key={trainer_id} pokemons={pokemons}/>
        </main>
    );
}