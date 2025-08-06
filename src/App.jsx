import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'
import { BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import Home from './Page/Home' 
import Footer from './Components/Footer'
import Menu from './Page/Menu'
import About from './Page/About'
import Contact from './Page/Contact'


function App() {
  return (
  <div className="App">
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
       </Routes>
       <Footer/>
      </Router>
    </div>
  )
}

export default App