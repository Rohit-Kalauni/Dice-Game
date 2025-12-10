import './App.css'
import React, { useState } from 'react'
import StartGame from './components/StartGame.jsx/StartGame'
import GamePlay from './components/GamePlay/GamePlay'


const App = () => {

  const[state,setState] = useState(true)

  function toogleGamePlay(){
    setState((prev)=> !prev)
  }
  return (
    <div>
      {state?<StartGame func={toogleGamePlay}/>:<GamePlay /> }
      
    </div>
  )
}

export default App
