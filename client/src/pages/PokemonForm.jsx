import { useState, useEffect } from 'react'
import { useNavigate } from "react-router";
function TypeCheckbox({ inputs, type, handleTypesChange }) {
    return (
        <div>
            <label>
                <input type="checkbox" className="type" name="types" checked={inputs.types.includes(`${type.id}`)} value={type.id} onChange={handleTypesChange}></input>
                {type.type}
            </label>
        </div>
    );
}
export default function PokemonForm() {
    const navigate = useNavigate();
    //form data
    const [inputs, setInputs]= useState({name: '', types: []});
    const [types, setTypes] = useState([]); //types store all the pokemon types available in the inventory
    useEffect(() => {
        fetch("/api/pokemons/add")
            .then(response => response.json())
            .then(response => response.types)
            .then(response => setTypes(response))
            .catch(err => console.log(err));
        console.log(types);
    }, []);

    function handleNameChange(e) {
        const value = e.target.value;
        setInputs(values => ({...values, name: value})); 
    }

    function handleTypesChange(e) {
        const {value, checked} = e.target;
        const arr = inputs.types;
        if (checked) {
            const temp = [...arr, value]; //append the newly added value
            setInputs(values => ({...values, types: temp}));
        }
        else {
            const temp = arr.filter(item => item != value); //remove the checked valu
            setInputs(values => ({...values, types: temp}));
        }
        return;
    }

    function handleSubmit(e) {
        e.preventDefault();
        const payload = inputs;
        console.log(JSON.stringify(payload));
        fetch("/api/pokemons", {
            method: "POST",
            headers: {
                "Content-Type": "Application/json",
            },
            body: JSON.stringify(payload),
        })  
            .then(response => response.json())
            .then(response => {
                setInputs({name: '', types: []});
                navigate("/pokemons");
            })
            .catch(err => {console.log(err);});

        return;
    }

    return (
        <main>
            <header>
                <h1>Add pokemon</h1>
            </header>
            <form onSubmit={handleSubmit}>
                <label htmlFor="name">Pokemon's name:</label>
                <input id="name" type="text" name="name" value={inputs.name} onChange={handleNameChange}required></input>
                <fieldset>
                    <legend>Select pokemon's type:</legend>
                    <div className="pokemon-options">
                        {
                            types.map(type => <TypeCheckbox key={type.id} inputs = {inputs} type={type} handleTypesChange={handleTypesChange} />)
                        }
                    </div>
                </fieldset>
                <button className="buttons" type="sumit">Submit</button>
            </form>
        </main>
    );
}