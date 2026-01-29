import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home.jsx'
import ProductList from './components/ProductList.jsx'
import WeatherApp from './components/WeatherApp.jsx'
import ValidarCupon from './components/ValidarCupon.jsx'

function App() {
  const nombreApp = "Mi tienda MERN";
  const fecha = new Date().toLocaleDateString();

  return (
    <div className="App">
      <ValidarCupon></ValidarCupon>
    </div>
  )
}

export default App
