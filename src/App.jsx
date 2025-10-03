import { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");

  // Handle button clicks
  const handleClick = (value) => {
    if (value === "C") {
      setDisplay(""); // clear
    } else if (value === "=") {
      try {
        // Replace ÷ with / for evaluation
        const result = eval(display.replace("÷", "/"));
        setDisplay(result.toString());
      } catch {
        setDisplay("Error");
      }
    } else if (value === "Capulong") {
      // Show full name when surname button clicked
      setDisplay("Marcus Noel L. Capulong - IT3B");
    } else {
      setDisplay(display + value);
    }
  };

  return (
    <div className="calculator-container">
      <h1>Calculator of Marcus Noel L. Capulong - IT3B</h1>
      <div className="calculator">
        <div className="display">{display || "0"}</div>
        <div className="buttons">
          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>
          <button onClick={() => handleClick("÷")}>÷</button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>
          <button onClick={() => handleClick("*")}>*</button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>
          <button onClick={() => handleClick("-")}>-</button>

          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick("C")}>C</button>
          <button onClick={() => handleClick("=")}>=</button>
          <button onClick={() => handleClick("+")}>+</button>
        </div>

        {/* Surname button */}
        <button
          className="surname-btn"
          onClick={() => handleClick("Capulong")}
        >
          Capulong
        </button>
      </div>
    </div>
  );
}

export default App;
