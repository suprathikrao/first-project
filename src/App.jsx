import React from 'react'
import './App.css'
import FirstComp from './PropContainer/FirstComp'
import SecondComp from './PropContainer/SecondComp'
import ThirdComp from './PropContainer/ThirdComp'
import FourthComp from './PropContainer/FourthComp'
import StateMgm from './StateMgm'
import { useState } from 'react'
import ClickEvent from './ClickEvent'
import FormExample from './FormExample'
import Chat from './Chat'
import SampleArray from './SampleArray'
import TempLit from './TempLit'
import UserPage from './UserPage'
import Employee from './Employee'
import Circuit from './Circuit'
import MultiState from './MultiState'
import Random from './Random'
import Apple from './Apple'
import FirstPage from './Routing.jsx/FirstPage'
import ThirdPage from './Routing.jsx/ThirdPage'
import FourthPage from './Routing.jsx/FourthPage'
import SecondPage from './Routing.jsx/SecondPage'
import {Routes,Route} from 'react-router-dom'
import NavBar from './NavBar'
import Delhi from './container/Delhi'
import UserContext from './container/UserContext'
import Home from './container/Home'
const App = () =>{
  const username = "Apple"
  return(
    <div>
      <UserContext.provider value={username}>
        <Home />
      </UserContext.provider>
      {/*<NavBar />
      <Delhi gift={gift} />*/}

      {/*<Routes>
        <Route path='/abc' element = {<FirstPage/>} />
        <Route path='/xyz' element = {<SecondPage/>} />
        <Route path='/vgf' element = {<ThirdPage/>} />
        <Route path='/pou' element = {<FourthPage/>} />
      </Routes>*/}
    </div>
  )
}
export default App;