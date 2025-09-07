import React from 'react'
import Cart from './components/cart.jsx'
import Shoppingwindow from './components/shoppingwindow.jsx'
import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import './App.css'
const App = () => {
  return (
    <>
     <Router>
      <Routes>
        <Route path='/' element={<Shoppingwindow/>}/>
        <Route path='/cart' element={<Cart/>}/>
      </Routes>
     </Router>
    </>
  )
}

export default App
