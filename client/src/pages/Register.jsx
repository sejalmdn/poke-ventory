import { useState } from "react";
import { useNavigate } from "react-router";
export default function Register() {
    const navigate = useNavigate();
    const [inputs, setInputs] = useState({email: '', username: '', password: ''})
    function handleChange(e) {
        const name = e.target.name;
        const value= e.target.value;
        setInputs(values => ({...values, [name]: value}));
    }
    function handleSubmit(e) {
        e.preventDefault();
        fetch("api/register",{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(inputs),
        })
            .then(response => response.json())
            .then(() => {
                setInputs({email: '', username: '', password: ''});
                navigate("/");
            })
            .catch(err => console.log(err))
    }
    return (
        <main>
            <header>
                <h1>Register</h1>
            </header>
            <form onSubmit={handleSubmit} className="Authentication">
                <label htmlFor="name">Enter Email: </label>
                <input type="text" name="email" value={inputs.email} onChange={handleChange}></input>
                <label htmlFor="username">Enter Username: </label>
                <input type="text" name="username" value={inputs.username} onChange={handleChange}></input>
                <label htmlFor="password">Enter Password: </label>
                <input type="password" name="password" value={inputs.password} onChange={handleChange}></input>
                <button className="buttons" type="submit">Submit</button>
            </form>
        </main>
    );
}