const pool = require("./pool");

//trainer queries

async function getAllTrainers() {
    const { rows } = await pool.query("SELECT * FROM trainers");
    return rows;
}

async function getTrainerById({trainer_id}) {
    const {rows} = await pool.query("SELECT * FROM trainers WHERE id = $1", [trainer_id]);
    return rows; async function getAllPokemonsByType() {
    const { rows } = await pool.query("SELECT LOWER(type) AS type, array_agg(name) AS pokemons FROM pokemons GROUP BY LOWER(type) ORDER BY LOWER(type)");
    return rows;
}
}

async function getTrainerByName(trainer_name) {
    const {rows} = await pool.query("SELECT * FROM trainers WHERE name = $1", [trainer_name]);
    return rows;
}

async function getPokemonsByTrainer({trainer_id}) {
    const {rows} = await pool.query("SELECT DISTINCT (pokemons.name) FROM trainer_pokemons INNER JOIN pokemons ON trainer_pokemons.pokemon_id = pokemons.id WHERE trainer_id = $1", [trainer_id]);
    return rows;
}

async function getTrainerAndPokemon({trainer_id, pokemon_id}) {
    const {rows} = await pool.query("SELECT * FROM trainers INNER JOIN trainer_pokemons ON trainers.id = trainer_pokemons.trainer_id INNER JOIN pokemons ON pokemons.id = trainer_pokemons.pokemon_id WHERE trainer_id = $1 AND pokemon_id = $2", [trainer_id, pokemon_id]);
    return rows;
}

async function addTrainer({name}) {
    await pool.query("INSERT INTO trainers(name) VALUES($1)", [name]);
}

async function addPokemonsByTrainer({trainer_id, pokemon_id}) {
    await pool.query("INSERT INTO trainer_pokemons (trainer_id, pokemon_id) VALUES ($1, $2)", [trainer_id, pokemon_id]);
}

//pokemon queries
async function getAllPokemonsByName() {
    const { rows } = await pool.query(`
        SELECT pokemons.id AS id, LOWER(name) AS name, array_agg(type) AS pokemons 
        FROM pokemons 
        INNER JOIN pokemon_type on pokemons.id = pokemon_type.pokemon_id
        INNER JOIN types on types.id = pokemon_type.type_id 
        GROUP BY pokemons.id, LOWER(name) ORDER BY LOWER(name)
        `);
    return rows;
}

async function getPokemonByName(pokemon_name) {
    const {rows} = await pool.query("SELECT * FROM pokemons WHERE name = $1", [pokemon_name]);
    return rows;
}

async function getAllPokemonsByType() {
    const { rows } = await pool.query(`
        SELECT types.id as id, LOWER(type) AS type, array_agg(name) AS pokemons 
        FROM pokemons 
        INNER JOIN pokemon_type on pokemons.id = pokemon_type.pokemon_id
        INNER JOIN types on types.id = pokemon_type.type_id 
        GROUP BY types.id, LOWER(type) ORDER BY LOWER(type)
        `);
    return rows;
}

async function addPokemon({name, types}) {
    const client = await pool.connect();
    try {
        await client.query("BEGIN");
        const {rows} = await client.query("INSERT INTO pokemons (name) VALUES ($1) RETURNING id",[name]);
        const pokemon_id = rows[0].id;
        const promises = types.map(async type_id => {
            await client.query("INSERT INTO pokemon_type(pokemon_id, type_id) VALUES ($1, $2)", [pokemon_id, type_id]);
        })
        await Promise.all(promises);
        await client.query("COMMIT");
    }
    catch (error) {
        await client.query("ROLLBACK");
        throw error;
    }
    finally {
        client.release();
    }
}

//type queries
async function getAllTypes() {
    const {rows} = await pool.query("SELECT * FROM types");
    return rows;
}

module.exports = {
    getPokemonByName,
    getTrainerByName,
    getTrainerById,
    getAllTrainers,
    addTrainer,
    addPokemonsByTrainer,
    getAllPokemonsByName,
    getAllPokemonsByType,
    addPokemon,
    getPokemonsByTrainer,
    getAllTypes,
    getTrainerAndPokemon
};