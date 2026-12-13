import { useEffect, useState } from "react";
import { Link }from "react-router";
export default function Trainer() {
    const [trainers, setTrainers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        fetch("/api")
        .then(response => response.json())
        .then(response => setTrainers(response.data))
        .catch(err => setError(err))
        .finally(() => setLoading(false));
    }, []);
    // if (loading) return <Loading />
    // if (err) return <Error err={err}/>
    if (error) console.log(error);
    const trainersList = trainers.map(trainer => 
                            <div key = {trainer.id} className="trainer-card">
                                <Link to={`/trainer/${trainer.id}/pokemons`}>
                                    <div className="trainer-name">
                                        {trainer.name}
                                    </div>
                                    <div className="trainer-tag">Trainer</div>
                                </Link>  
                            </div>
                        );
    return (
        <main>
            <header>
                <div>
                    <h1>Trainers</h1>
                </div>
                <div className="buttons">
                    <Link to="/trainer/add">+ Add a trainer</Link>
                </div>
            </header>
            <div className="trainer-data">
                {trainersList}
            </div>
    
        </main>
    );
}