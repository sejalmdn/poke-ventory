const { Router } = require("express");
const dataRouter = Router();
const trainersController = require("../controller/trainersController");
const pokemonsController = require("../controller/pokemonsController");
const loginController = require("../controller/loginController");
const registerController = require("../controller/registerController");
const checkAuthenticated = require("../middleware/authentication");

dataRouter.get("/api/login", loginController.loginGet);
dataRouter.post("/api/login", loginController.loginPost);
dataRouter.get("/api/register", registerController.registerGet);
dataRouter.post("/api/register", registerController.registerPost);
dataRouter.get("/api", trainersController.getAllTrainers);
dataRouter.post("/api", trainersController.addTrainer);
dataRouter.get("/api/trainer", checkAuthenticated, trainersController.addTrainerGet);
dataRouter.get("/api/:trainer_id/pokemons", trainersController.getTrainer);
dataRouter.get("/api/pokemons", pokemonsController.getAllPokemonsByGroup);
dataRouter.get("/api/pokemons/add", checkAuthenticated, pokemonsController.addPokemonGet); dataRouter.post("/api/pokemons", pokemonsController.addPokemon);
dataRouter.get("/api/:trainer_id/pokemons/add", checkAuthenticated, trainersController.addPokemonsByTrainerGet);
dataRouter.post("/api/:trainer_id/pokemons", trainersController.addPokemonsByTrainer)
module.exports = dataRouter;