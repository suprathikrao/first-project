import React from "react";
const FirstComp=(props)=>{
    const{model,color,year,location} = props.myCar
    return(
        <div>
           <div>{model}</div>
           <div>{color}</div>
           <div>{year}</div>
           <div>{location}</div>
        </div>
    )
}
export default FirstComp;