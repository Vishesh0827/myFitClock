import React, { useContext, useState } from 'react'
 import {Link,NavLink} from 'react-router-dom'
import Modal from '../Modal/Modal';
import UserContext from '../../context/UserContext';
import Welcome from '../Welcome';
import Dropdown from '../Modal/DropdownNav';
function Header () {
const[showmodal,setShowmodal]=useState(false)
    const {signUpuser}=useContext(UserContext)
  const [drop,setDrop]=useState(false)
    return ( 
<>
<div>
{showmodal && <Modal onclose={()=>setShowmodal(false)} />}
<nav className="bg-slate-950 flex justify-between items-center h-20 p-2 md:p-4"> 
    <div className="text-white font-bold text-lg">myfitClock</div>
    <ul className="text-white md:flex hidden ">

    <li className="relative px-6 cursor-pointer">
    <NavLink to="/" 
    className={({ isActive}) => ` ${isActive ? "text-blue-400":"text-white" }`} >
    Home </NavLink></li>

    
   <li className="relative px-6 cursor-pointer">
    <NavLink to="/about" 
    className={({ isActive}) => `${isActive ? "text-blue-400":"text-white" }`} > About Us</NavLink></li>


    <li className="relative px-6 cursor-pointer">
    <NavLink to="/nutrition" 
    className={({ isActive}) => `${isActive ? "text-blue-400":"text-white" }`} > Nutrition </NavLink></li>

    <li className="relative px-6 cursor-pointer">
    <NavLink to="/workouts" 
    className={({ isActive}) => `${isActive ? "text-blue-400":"text-white" }`} > Workouts </NavLink></li> 

    </ul>
    <div className=" flex flex-col text-center mb-2">
    <button className="text-white md:bg-indigo-950 md:block md:rounded-3xl md:text-sm hidden hover:text-blue-400" onClick={()=>{setShowmodal(true)}}>Login/SignUp</button>
    <div className="md:text-white md:text-md">{signUpuser.user && <Welcome />}</div>
    <div className="md:hidden text-white text-2xl"><button className="bg-slate-950" onClick={()=>{setDrop(!drop)}}>&#8801;</button> </div>
    <div className="md:hidden">
    {drop && <Dropdown />}</div>
    </div>
    
    </nav> 
    
    </div>
</>
     );
}

export default Header;