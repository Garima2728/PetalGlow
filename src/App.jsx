import React from 'react'
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import './App.css'
import Main from './Components/Main'
import LogIn from './Components/LogIn'
import Cart from './Components/Cart';
import Payment from './Components/Payment';
const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Main/>}/>
      <Route path='/login' element={<LogIn/>}/>
      <Route path='/cart' element={<Cart/>}/>
      <Route path='/payment' element={<Payment/>}/>
    </Routes>
    </BrowserRouter>
  )
}

export default App
