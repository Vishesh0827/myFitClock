import React, { useCallback, useContext, useEffect } from "react";
import { X } from 'lucide-react';
import { User } from 'lucide-react';
import { Key } from 'lucide-react';
import { useState } from "react";
import UserContext from "../../context/UserContext";

function Modal({onclose}) {
    const [user,setUser]= useState("")
   const [pass,setPass]=useState("")
   const [msg,setMsg]=useState("")
{/*const check =()=>{

    if(user.length>0 && pass.length>0){
        setMsg(`Welcome ${user} `)
      setTimeout(()=> {
        onclose();
       },1000); 
    }
    else{
        setMsg("Invalid Credentials")
    }
}
*/}
const {SetsignUpuser}=useContext(UserContext);

const handleSubmit=()=>{
   if(user && pass){
    setMsg(`Welcome ${user} `)
    setTimeout(()=> {
      onclose();
     },1000); 
    SetsignUpuser({user,pass})};

}
    
   // useEffect(()=>{
     //   handleSubmit(),[handleSubmit,msg]
   // })
    return (
        <>
        <div className="bg-slate-900 fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center bg-black bg-opacity-50">
         <div className=" bg-violet-700 bg-opacity-50 backdrop-blur-sm w-[30%] mx-auto rounded-xl flex flex-col p-5">

           <button className="text-white p-2 place-self-end" onClick={onclose}><X size={15} width={15}/></button>
        
<div className="flex flex-col w-[25%] mx-auto text-center justify-center">
    <p className="text-white text-3xl font-bold mb-2 font-mono"> Login </p>
    <div className=" border-b-4 border-white w-[35%] mx-auto mb-5"></div>
    <div className="flex justify-center gap-2">
    <p className=""> <User color="white"/></p>
    <input type="text" placeholder="Enter your Username"  onChange={(e)=>setUser(e.target.value)}  className="rounded-lg mb-3 p-1"/></div>
    <div className="flex gap-2 justify-center">
    <p><Key color="white"/></p>
    <input type="password" placeholder="Enter your Password"  onChange={(e)=>setPass(e.target.value)} className="rounded-lg mb-3 p-1"/></div>
    <button onClick={handleSubmit} className="text-white rounded-2xl mb-3">Log In</button>
    <p className=" text-blue-200 text-lg">{msg}</p>
</div>

</div>


</div>
        </>
     );
}


export default Modal;
