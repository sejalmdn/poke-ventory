import Header from './components/Header'
import { Outlet } from 'react-router'
import './App.css'

function App() {

  return (
    <>
      <Header />
      <Outlet />
    </>
  )
}

export default App
