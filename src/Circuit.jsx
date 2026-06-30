import React from "react";
import { useState } from "react";
const fruits = ['banana','apple']
const juice = ['strawberry','pineapple']
const nice = [...fruits,...juice]
console.log(nice)
const boj = {a:1,b:2}
const job = {c:3,d:4}
const total = {...boj,...job}
console.log(total)
const Circuit=()=>{
    const[game,setGame]=useState(true)
const Mygame=()=>{
    return(
        <div>i love ms.dhoni</div>
    )
}
    return(
        <div>
            {game&&<Mygame/>}
        </div>
    )
}
export default Circuit;