import { useState } from "react";
import { useNavigate } from "react-router";

export default function TrainerForm() {
    const navigate = useNavigate();
    const[inputs, setInputs] = useState({name: ''});
    function handleNameChange(e) {
        setInputs(values => ({...values, name: e.target.value}));
    }
    function handleSubmit(e) {
        e.preventDefault();
        fetch("/api", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(inputs),
        })
            .then(response => response.json())
            .then(response => {
                setInputs({name: ''});
                navigate("/");
            })
            .catch(err => console.log(err));
    }
    return (
        <main>
            <header>
                <h1>Add trainer</h1>
            </header>
            <div>
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="name">Trainer's Name:</label>
                        <input type="text" name="name" id="name" value={inputs.name} onChange={handleNameChange} required></input>
                    </div>
                    <div>
                        <button className="buttons" type="submit">Submit</button>
                    </div>
                </form>
            </div>
            
        </main>
    );
}