import React from "react";
import { useState,useContext } from "react";
import UserContext from "./UserContext";

const UserContextProvider=({children})=>{
const[signUpuser,SetsignUpuser]=useState('')
return(
    <UserContext.Provider value={{signUpuser,SetsignUpuser}}>
        {children}
    </UserContext.Provider>
)

}

export default UserContextProvider;