import React from "react";
import {useState,useEffect} from "react";
const StateMgm=()=>{
    const[city,setCity] = useState("Hyderabad")
    useEffect(()=>{
        if(city === "Goa") {
            setCity("Banglore")
        }else {
            setCity("delhi")
        }
    },[city])
    return(
        <div>i live in {city}</div>
    )
}
export default StateMgm;