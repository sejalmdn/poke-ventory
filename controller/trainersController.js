const { raw } = require("express");
const db =  require("../db/queries");
const pokemonImagesController = require("./pokemonImagesController"); 
const {body, validationResult, matchedData} = require("express-validator");

const alphaErr = "must only contain letters and first name, middle last should be separated by space.";
const lengthErr ="must be between 1 and 20 character.";
const nameErr = "already exists.";
const selectErr = "must be selected."
const pokemonErr = "already has been added."

const validateTrainer = [
    body("name").trim()
        .custom( name => {
            const res = /^[a-z]+\s*[a-z]+$/i.test(name);
            if (!res) {
                throw new Error(`Name ${alphaErr}`);
            }
            return true;
        })
        .isLength({min: 1, max: 20}).withMessage(`Name ${lengthErr}`)
        .custom (async name => {
            const trainer = await db.getTrainerByName(name);
            if (trainer.length !== 0) {
                throw new Error(`Name ${nameErr}`);
            }
            return true;
        }),
];

const validatePokemon = [
    body("pokemon_id")
        .notEmpty().withMessage(`A pokemon ${selectErr}`)
        .bail()
        .custom(async (pokemon_id, {req}) => {
            const {trainer_id} = req.params;
            const value = await db.getTrainerAndPokemon({trainer_id, pokemon_id});
            if (value.length !== 0) {
                throw new Error (`Pokemon ${pokemonErr}`);
            }
            return true;
        }),
]
async function getAllTrainers(req, res) {
    try {
        const trainers = await db.getAllTrainers();
        return res.status(200).json({ data: trainers });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({ message: "Internal Server Error."});
    }
    
}

const addTrainer = [
    validateTrainer, async (req, res) => {
        const errors = validationResult(req);
        // if (!errors.isEmpty()) {
        //     //to change
        //     return res.render("addTrainer", {errors: errors.mapped()});
        // }

        try {
            const {name} = matchedData(req);
            await db.addTrainer({name});
        }
        catch (err) {
            console.log("Error while posting trainer data: ",err);
            return res.status(500).json({message: "Internal server error!"});
        }

        return res.status(201).json({ message: "Trainer successfully added!" });
    }
];

async function addTrainerGet(req, res) {
    res.render("addTrainer");
}

async function getTrainer(req, res) {
    const trainer_id = parseInt(req.params.trainer_id);
    try {
        const row = await db.getTrainerById({trainer_id});
        if (row.length === 0) {
            return res.status(404).send(`Trainer with trainer id ${trainer_id} does not exist!`);
        }
        const name = row[0].name;
        const rows = await db.getPokemonsByTrainer({trainer_id});
        const pokemons = rows.map(row => row.name);
        const images = await pokemonImagesController.getPokemonImages(pokemons);
        return res.status(200).json({ name: name, pokemons: pokemons });
    }
    catch (err) {
        console.log(`Error while fetching ${trainer_id} data: ${err}`);
        return res.status(500).send("Internal server error!");
    }
}

async function getTrainerNameAndPokemons(trainer_id) {
    const row = await db.getTrainerById({trainer_id});
    if (row.length === 0) return null;
    const name = row[0].name;
    const pokemons = await db.getAllPokemonsByName();
    return {name: name, pokemons: pokemons};
}

async function addPokemonsByTrainerGet(req, res) {
    try {
        const trainer_id = parseInt(req.params.trainer_id);
        
        const data = await getTrainerNameAndPokemons(trainer_id); //return {name: '', pokemons: [{id: int, name: '', types:[]},..]}
        if (!data) {
            return res.status(404).send(`Trainer with trainer id ${trainer_id} does not exist!`);
        }
        return res.status(200).json({data: data});
    }
    catch(err) {
        console.log(err);
        return res.status(500).send("Internal server error!");
    }
}

const addPokemonsByTrainer = [
    validatePokemon, async (req, res) => {
        console.log(req.body);
        const trainer_id = parseInt(req.params.trainer_id);;
        const data = await getTrainerNameAndPokemons(trainer_id);
        const {pokemon_id} = matchedData(req);
        const errors = validationResult(req);
        // console.log(errors);
        // if (!errors.isEmpty()) {
        //     return res.render("addPokemonTrainer", {trainer_id: trainer_id, pokemons: data.pokemons, name: data.name, errors: errors.mapped()});
        // }
        
        try {
            await db.addPokemonsByTrainer({trainer_id, pokemon_id});
        }
        catch (err) {
            console.log(`Error while posting pokemon data for a trainer: ${err}`);
            return res.status(500).json({ message: "Internal Server Error!" });
        }
        res.status(201).json({ message: "Pokemon successfully added!" });
    }
];

module.exports = {getAllTrainers, addTrainer, addTrainerGet, getTrainer, addPokemonsByTrainerGet, addPokemonsByTrainer};