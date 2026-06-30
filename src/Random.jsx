import React from "react";
import { useState,useEffect } from "react";
const Random=()=>{
    const[users,setUsers]=useState([]);
    const datahandler=async()=>{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const newData = await response.json();
        setUsers(newData)
    }
    useEffect(()=>{
        datahandler();
    },[])
    return(
        <div>
            {users.map((item)=>{
                return(
                    <div key={item.id}>
                        {item.id}
                        {item.username}
                        {item.address.city}
                    </div>
                )
            })}
        </div>
    )
}
export default Random;