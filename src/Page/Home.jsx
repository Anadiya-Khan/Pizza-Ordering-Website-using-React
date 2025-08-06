import { Button } from '@mui/material'
import React from 'react'
import {Link} from 'react-router-dom';
import banner from '../assets/pizza.jpeg'
import '../styles/Home.css'

const Home = () => {
  return (
    <div className='home' style={{backgroundImage:`url(${banner})`}}>
      <div className='headerContainer'>
        <h1>Pedro's Pizzeria</h1>
        <p>PIZZA TO FIT ANY TASTE</p>
        <link to="/menu"></link>
        <button>ORDER NOW</button>
      </div>
    </div>
  )
}

export default Home
