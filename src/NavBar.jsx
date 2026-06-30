import React from "react";
import { Link } from "react-router-dom";
const NavBar=()=>{
    return(
        <div className="Navsection">
            <ul>
                <Link to='/abc'>
                <li>FirstPage</li> 
                </Link>
                <Link to='/xyz'><li>SecondPage</li></Link>
                <Link to='/vgf'><li>ThirdPage</li></Link>
                <Link to='/pou'><li>FourthPage</li></Link>
           </ul>
        </div>
    )
}
export default NavBar;