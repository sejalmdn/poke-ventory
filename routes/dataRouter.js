const { Router } = require("express");
const dataRouter = Router();
const trainersController = require("../controller/trainersController");
const pokemonsController = require("../controller/pokemonsController");
const loginController = require("../controller/loginController");
const registerController = require("../controller/registerController");
const checkAuthenticated = require("../middleware/authentication");

dataRouter.get("/login", loginController.loginGet);
dataRouter.post("/login", loginController.loginPost);
dataRouter.get("/register", registerController.registerGet);
dataRouter.post("/register", registerController.registerPost);
dataRouter.get("/", trainersController.getAllTrainers);
dataRouter.post("/", trainersController.addTrainer);
dataRouter.get("/trainer", checkAuthenticated, trainersController.addTrainerGet);
dataRouter.get("/:trainer_id/pokemons", trainersController.getTrainer);
dataRouter.get("/pokemons", pokemonsController.getAllPokemonsByGroup);
dataRouter.get("/pokemons/add", checkAuthenticated, pokemonsController.addPokemonGet);
dataRouter.post("/pokemons", pokemonsController.addPokemon);
dataRouter.get("/:trainer_id/pokemons/add", checkAuthenticated, trainersController.addPokemonsByTrainerGet);
dataRouter.post("/:trainer_id/pokemons", trainersController.addPokemonsByTrainer)
module.exports = dataRouter;