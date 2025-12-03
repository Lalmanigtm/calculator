import React from "react";
import "./ButtonsContainer.css";

const ButtonsContainer = () => {
  const Buttons = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <div id="buttons-container">
      {Buttons.map((buttonName, index) => (
        <button key={index}>{buttonName}</button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
