import React from "react";
 import {Link,NavLink} from 'react-router-dom'

function Dropdown() {
    return (  
        <>
 <div className="text-white bg-slate-950 bg-opacity-85 cursor-pointer absolute rounded-md w-28">
      <ul>
          <li className="hover:bg-violet-500 p-2">
          <NavLink to="/">
        Home</NavLink>
      </li>
      <li className="hover:bg-violet-500 p-2">
      <NavLink to="/about">
        About Us</NavLink>
      </li>
    </ul>

</div>
        </>
    );
}

export default Dropdown;