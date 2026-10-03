const { Router } = require("express");
const dataRouter = Router();
const trainersController = require("../controller/trainersController");
const pokemonsController = require("../controller/pokemonsController");

dataRouter.get("/", trainersController.getAllTrainers);
dataRouter.post("/", trainersController.addTrainer);
dataRouter.get("/trainer", trainersController.addTrainerGet);
dataRouter.get("/:trainer_id/pokemons", trainersController.getTrainer);
dataRouter.get("/pokemons", pokemonsController.getAllPokemonsByGroup);
dataRouter.get("/pokemons/add", pokemonsController.addPokemonGet);
dataRouter.post("/pokemons", pokemonsController.addPokemon);
dataRouter.get("/:trainer_id/pokemons/add", trainersController.addPokemonsByTrainerGet);
dataRouter.post("/:trainer_id/pokemons", trainersController.addPokemonsByTrainer)
module.exports = dataRouter;