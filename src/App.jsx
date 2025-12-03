import React from "react";
// import styles from "./App.module.css";
import "./App.css";
import Display from "./Components/Display";
import ButtonsContainer from "./Components/ButtonsContainer";
// import styles from ""

const App = () => {
  return (
    <>
      <div className="calculator">
        <Display />
        <ButtonsContainer />
      </div>
    </>
  );
};

export default App;
