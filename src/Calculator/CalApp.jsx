import { useState } from "react";
import "./calculator.css";
import CalApp2 from "./CalApp2";
import TikTakTeo from "./TikTakTeo";
import CalApp3 from "./CalApp3";

function CalApp() {
  const [value, setValue] = useState("");

  const handleClick = (e) => {
    setValue(value + e.target.name);
  };

  const clear = () => {
    setValue("");
  };

  const backspace = () => {
    setValue(value.slice(0, -1));
  };

  const calculate = () => {
    try {
      setValue(eval(value).toString());
    } catch (error) {
      setValue("Error", error);
    }
  };

  return (
     <div className="flex justify-center mx-auto pr-5 max-w[1200px] gap-4">
     <div className="container2">
      <form>
        <input type="text" value={value} readOnly />
      </form>

      <div className="keypad">
        <button name="7" onClick={handleClick}>7</button>
        <button name="8" onClick={handleClick}>8</button>
        <button name="9" onClick={handleClick}>9</button>
        <button className="highlight" name="*" onClick={handleClick}>*</button>

        <button name="4" onClick={handleClick}>4</button>
        <button name="5" onClick={handleClick}>5</button>
        <button name="6" onClick={handleClick}>6</button>
        <button className="highlight" name="-" onClick={handleClick}>-</button>

        <button name="1" onClick={handleClick}>1</button>
        <button name="2" onClick={handleClick}>2</button>
        <button name="3" onClick={handleClick}>3</button>
        <button className="highlight" name="+" onClick={handleClick}>+</button>
        <button name="0" onClick={handleClick}>0</button>
        <button name="." onClick={handleClick}>.</button>
        <button onClick={calculate} className="bg-sky-600 text-white">=</button>
        <button className="highlight" name="/" onClick={handleClick}>/</button>
         <button className="bg-red-700 text-white" style={{background: "orange", color: "#fff"}} onClick={clear}>AC</button>
        <button className="highlight equal" onClick={backspace}>DEL</button>
      </div>
    </div>
    <div>
         <CalApp2/>
    </div>
    <TikTakTeo/>
    <CalApp3/>
     </div>
  );
}

export default CalApp;
