import React, { useState } from "react";
import "./GamePlay.css";
import StartGame from "../StartGame.jsx/StartGame";
import TotalScore from "../TotalScore/TotalScore";
import NumberSelector from "../NumberSelector/NumberSelector";
import RoleDice from "../RoleDice/RoleDice";
import ShowRules from "../ShowRules/ShowRules";
const GamePlay = () => {

  const[score,setScore]=useState(0)
  const[selectNumber,setSelectNumber] = useState();
  const[state,setState]=useState(1);
  const[error,setError]=useState()
  const[showState,setshowState]=useState(false)


  
function getRandomNumber(min, max) {
  return  Math.floor(Math.random() * (max - min) + min);
}

const roleDice = ()=>{
  
  if(!selectNumber){
setError("You have not selected any number")
return
  } 
  
  const randomNumber = getRandomNumber(1,7)
  setState((prev)=> randomNumber)

  if(selectNumber===randomNumber){
 setScore((prev)=> prev+ randomNumber ) 
}
else{
  setScore((prev)=> prev-2)
}

setSelectNumber(undefined)
}

const reset = ()=>{
  setScore(0)
}



  return (

    <>
      <div className="game_play_container">
        <TotalScore score={score} />
        <NumberSelector
        setError={setError}
        error={error}  
        selectNumber={selectNumber}
        setSelectNumber={setSelectNumber}
        />
      </div>

      <RoleDice
      state={state}
      roleDice={roleDice}
      
      />
<div className="button_div">

      <button className="first_button" onClick={reset}>Reset Score</button>
      <button className="second_button" onClick={()=>setshowState((prev)=>!prev)}>
        {showState?"Hide":"Show"}
         Rule</button>
</div>


{showState&&<ShowRules/>}
    </>
  );
};

export default GamePlay;
