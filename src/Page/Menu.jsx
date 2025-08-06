import Menutem from '../Components/Menutem';
import { Menulist } from '../Helpers/Menulist';
import React from 'react'
import '../styles/Menu.css'

const Menu = () => {
  return (
    <div className='menu'>
        <h1 className='menuTitle'>Our Menu</h1>
        <div className='menuList'>
        {Menulist.map((menulist,key)=>{
        return ( <Menutem
         key={key}
         image={menulist.image} 
         name={menulist.name} 
         price={menulist.price}/>
        )})}
        </div>
    </div>
  )
}

export default Menu
