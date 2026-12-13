import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
// import './index.css'
import App from './App.jsx'
import Trainer from './pages/Trainer.jsx'
import Pokemon from './pages/Pokemon.jsx'
import TrainersPokemon from './pages/TrainersPokemon.jsx'
import PokemonForm from './pages/PokemonForm.jsx'
import TrainerForm from './pages/TrainerForm.jsx'
import TrainerPokemonForm from './pages/TrainerPokemonForm.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {index: true, element: <Trainer />},
      {
        path: "pokemons",
        children: [
          {index: true, element: <Pokemon />},
          {path: "add", element: <PokemonForm />},
        ],
      },
      {
        path: "trainer",
        children: [
          {
            path: ":trainer_id/pokemons",
            children: [
              {index: true, element: <TrainersPokemon />},
              {path: "add", element: <TrainerPokemonForm />},
            ],
          },
          {path: "add", element: <TrainerForm />},
        ],
      },
      {path: "login", element: <Login /> },
      {path: "register", element: <Register />},
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
