import React, { useContext } from "react";
import UserContext from "../context/UserContext";
function Welcome() {
    const{signUpuser}=useContext(UserContext)
    return ( 
        <>
        <h1>Welcome {signUpuser.user} </h1>
        </>
     );
}

export default Welcome;