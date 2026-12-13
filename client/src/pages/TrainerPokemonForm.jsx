import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
function SelectPokemon({handleChange, pokemon}) {
    return (
        <option value={pokemon.id}>{pokemon.name}</option>
    );
}

export default function TrainerPokemonForm() {
    const params = useParams();
    const navigate = useNavigate();
    const trainer_id = params.trainer_id;
    const [inputs, setInputs] = useState({pokemon: ''});
    const [data, setData] = useState({name: '', pokemons: []});
    const name = data.name;
    const pokemons = data.pokemons;
    useEffect(() => {
        //fetch trainer's name and all the available pokemons
        fetch(`/api/${trainer_id}/pokemons/add`)
            .then(response => response.json())
            .then(response => setData(response.data))
            .catch(err => console.log(err));
    }, [])
    function handleChange(e) {
        setInputs({pokemon: e.target.value});
    }
    function handleSubmit(e){
        console.log(inputs.pokemon);
        e.preventDefault();
        fetch(`/api/${trainer_id}/pokemons`, {
            method: "POST",
            headers: {
                "Content-type": "application/json",
            },
            body: JSON.stringify({pokemon_id: inputs.pokemon}),
        })
            .then(response => response.json())
            .then(() => {
                setInputs({pokemon: ''});
                navigate(`/trainer/${trainer_id}/pokemons`);
            })
            .catch(err => console.log(err));
    }
    return (
        <main>
            <header>
                <h1>{name}</h1>
                <h2>New Pokemon Catch? Add</h2>
            </header>
            <div>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="pokemon">Select Pokemon: </label>
                        <select id="pokemon" name="pokemon_id" onChange={handleChange} value={inputs.pokemon}>
                            <option value="">--choose a pokemon--</option>
                            {pokemons.map(pokemon => <SelectPokemon key={pokemon.id} handleChange={handleChange} pokemon={pokemon}/>)}
                        </select>
                    </div>
                    <div>
                        <button className="buttons" type="submit">Submit</button>
                    </div>
                </form>
            </div>
        </main>
    );
}