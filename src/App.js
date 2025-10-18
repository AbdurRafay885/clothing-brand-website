import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import Contact from './components/Contact'
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router-dom";

function App () {
  
  return (
    <Router>
      <Navbar/>
     <div>
     <Routes>
            <Route exact path="/" element={<Home/>}></Route>
            {/* <Route exact path="/products"element={<Products/>}></Route>
            <Route exact path="/pricing"element={<Pricings/>}></Route> */}
            <Route exact path="/contact" element={<Contact/>}></Route>
            <Route exact path="/login"element={<Login/>}></Route>
            <Route exact path="/signup"element={<Signup/>}></Route>
          </Routes>

     </div>

    </Router>
    

  )
}

export default App

