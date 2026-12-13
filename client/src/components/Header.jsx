import { Link } from 'react-router'
export default function Header() {
    return (
        <nav>
            <div className="left">
                <div className="outer-circle">
                    <div className="inner-circle"> </div>
                </div>
                <h3>Poke-ventory</h3>
            </div>
            <div className="right">
                <div className="buttons">
                    <Link to="/">Trainers</Link>
                </div>
                <div className="buttons">
                    <Link to="pokemons">Pokemons</Link>
                </div>
            </div>
        </nav>
    );
}