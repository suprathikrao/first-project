import React from "react";
import { userdata } from "./data";
console.log(userdata)

let players = [
  {
    cricket: "dhoni",
    chess: "rahul",
    hockey: "dayachand",
  },
];

const SampleArray = () => {
  return (
    <div>
      {userdata.map((user)=>{
        return(
          <div>
            <div>{user.username}</div>
            <div>{user.email}</div>
            <div>{user.id}</div>
            <div>{user.address}</div>
            <div>{user.company}</div>
            <div>{user.address.street}</div>
          </div>
        )
      })}
    </div>
  );
};

export default SampleArray;