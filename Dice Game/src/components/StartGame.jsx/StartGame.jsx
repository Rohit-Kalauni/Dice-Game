import React from "react";
import "./StartGame.css";
const StartGame = (props) => {
  return (
    <div className="top-container">
      <div className="image-container">
        <img src="./src/images/dices 1.png" alt="dice" />
      </div>
      <div className="text-container">
        <h1>DICE GAME</h1>
        <div className="button-div">

        <button className="button-class" onClick={props.func}>Play Now</button>
        </div>
      </div>
    </div>
  );
};

export default StartGame;
