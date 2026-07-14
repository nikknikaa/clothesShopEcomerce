import React from 'react'
import './App.css'
import { IoHome } from "react-icons/io5";
import { BrowserRouter, Route, Routes } from 'react-router';
import Product from './pages/Product';
import Contact from './pages/Contact';
import Home from './pages/Home';
import About from './pages/About';
import Routelayout from './layout/Routelayout';
import ProductDetail from './pages/ProductDetail';



function App() {
  return (
    <>
      {/* <div className='bg-pink-200 '>App
      <IoHome className='text-white-500'/> for icon
      </div> */}

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Routelayout />}>
            <Route path="/" element={<Home />}></Route>
            <Route path="/product" element={<Product />}></Route>
            <Route path="/contact" element={<Contact />}></Route>
            <Route path='/about' element={<About></About>}> </Route>
            <Route path="/product/:id" element={<ProductDetail/>}></Route>
          </Route>
        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App