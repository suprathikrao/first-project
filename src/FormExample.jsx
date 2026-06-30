import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
const FormExample=()=>{
    const[userName,setUserName] = useState("")
    const getUserName=(event)=>{
        setUserName(event.target.value)
    }
    const[newUserDetails,setNewUserDetails] = useState()
    const notify = () => toast("you entered successfully");
    const getUserDetails=(e)=>{
        e.preventDefault()
        setNewUserDetails(userName)
        notify()
    }



    return(
        
        <section className="FormSection">
            <h1 className="input">hello{newUserDetails}</h1>
            <ToastContainer />
            <div className="dev">
                <form>
                <input type="text" placeholder="enter your name" onChange={getUserName} />
                <br />
                <button onClick={getUserDetails}>submit</button>
                </form>
            </div>
        </section>
        
    )
}
export default FormExample;