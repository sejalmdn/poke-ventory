const db = require("../db/queries");
const pokemonImagesController = require("./pokemonImagesController");
const {body, validationResult, matchedData} = require("express-validator");

const alphaErr = "must only contain letters and first name, middle last should be separated by space.";
const lengthErr ="must be between 1 and 20 character.";
const nameErr = "already exists.";
const selectErr = "At least one type has to be selected.";

const validatePokemon = [
    body("name").trim()
        .custom( name => {
            const res = /^[a-z]+-*[a-z]+$/i.test(name);
            if (!res) {
                throw new Error(`Name ${alphaErr}`);
            }
            return true;
        })
        .isLength({min: 1, max: 20}).withMessage(`Name ${lengthErr}`)
        .custom (async name => {
            const pokemon = await db.getPokemonByName(name);
            if (pokemon.length !== 0) {
                throw new Error(`Name ${nameErr}`);
            }
            return true;
        }),
    body("types")
        .exists().withMessage(selectErr)
]

async function getAllPokemonsByGroup(req, res) {
    try {
        const types = await db.getAllPokemonsByType();
        const promises = types.map(async(type) => {
            return await pokemonImagesController.getPokemonImages(type.pokemons);
        })

        const images = await Promise.all(promises);
        return res.status(200).json({ types: types });
    }
    catch (err) {
        console.log(err);
        res.status(500).send("Internal server error!");
    }

}

async function addPokemonGet(req, res) {
    const types = await db.getAllTypes();
    res.status(200).json({ types: types });
}


const addPokemon = [
    validatePokemon, async (req, res) => {
        const errors = validationResult(req);
        const types = await db.getAllTypes();
        // if (!errors.isEmpty()) {
        //     //to change
        //     return res.render("addPokemon", {types: types, errors: errors.mapped()});
        // }
        try {
            let {name, types} = matchedData(req);
            if (!Array.isArray(types)) {
                types = [types];
            }
            await db.addPokemon({name, types});    
        }
        catch(err) {
            console.log(err);
            return res.status(500).json({ message: "Internal server error!" });
        }
        res.status(201).json({ message: "Successful addition"});
    }
]


module.exports = {getAllPokemonsByGroup, addPokemonGet, addPokemon};