import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar';
import { setAuthToken } from './api';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  if(token) setAuthToken(token);
  return (
    <BrowserRouter>
      <Navbar token={token} setToken={setToken}/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop/:id" element={<Shop />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/login" element={<Login setToken={t=>{setToken(t);localStorage.setItem('token',t); setAuthToken(t);}}} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
