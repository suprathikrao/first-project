import React,{useEffect,useState} from "react";
const Apple=()=>{
    const[users,setUsers]=useState()
    const datahandler=async()=>{
        response = await fetch("https://jsonplaceholder.typicode.com/users")
        newData = await response.json()
    }
    useEffect(()=>{
        setUsers(datahandler)
    },[])
    return(
        <div>
            {users.map((item)=>{
                return(
                    <div>
                        <h1>{item.id}</h1>
                        <h1>{item.name}</h1>
                        <h2>{item.address}</h2>
                    </div>
                )
            })}
        </div>
    )
}
export default Apple;