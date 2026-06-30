import React,{useEffect, useState} from "react";
const UserDetails = "https://jsonplaceholder.typicode.com/posts"
console.log('i am link from api',UserDetails)
const UserPage=()=>{
    const [user,setUser] = useState([])
    const UserHandler=async()=>{
        const response = await fetch(UserDetails)
        const newData = await response.json()
        setUser(newData)
    }
useEffect(()=>{
    console.log(UserHandler)
},[])
console.log(user)
    return(
        <div>{user.map((item)=>{
            return(
                <div className="current">
                   <h2 style={{color:"blue"}}>{item.title}</h2> 
                   <h3 style={{color:"brown"}}>{item.body}</h3>
                </div>
            )
        })}
        </div>
    )
}
export default UserPage;