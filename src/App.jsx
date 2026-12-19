import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import State from './components/State'
import Form from './components/Form'


function App() {
  
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/state'element={<State/>}/>
      <Route path='/form' element={<Form/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}
export default App;


