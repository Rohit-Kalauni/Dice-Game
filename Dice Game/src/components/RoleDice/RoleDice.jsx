import React from 'react'
import { useState } from 'react';
import "./RoleDice.css"
const RoleDice = ({state,roleDice}) => {

      



  return (
    <div>
      <div className="dice_img" >
        <img src= {`../src/images/dice_${state}.png`} onClick={roleDice}  alt="dice1"/>
        <p>Click on Dice to roll</p>
      </div>
    </div>
  )
}

export default RoleDice
