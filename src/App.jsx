import Display from "./components/Display";
import ButtonsContainer from "./components/ButtonsContainer";
import styles from "./App.module.css";
import { useState, useEffect } from "react";

function App() {
  const [calVal, setCalVal] = useState("");

  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      try {
        const result = eval(calVal);
        setCalVal(result.toString());
      } catch {
        setCalVal("Error");
      }
    } else {
      setCalVal(calVal + buttonText);
    }
  };

  useEffect(() => {
    const handleKeyPress = (event) => {
      const { key } = event;

      if (/[0-9+\-*/.]/.test(key)) {
        setCalVal((prev) => prev + key);
      } else if (key === "Enter" || key === "=") {
        try {
          const result = eval(calVal);
          setCalVal(result.toString());
        } catch {
          setCalVal("Error");
        }
      } else if (key === "Backspace") {
        setCalVal((prev) => prev.slice(0, -1));
      } else if (key === "Escape") {
        setCalVal("");
      }
    };

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [calVal]);

  return (
    <div className={styles.app}>
      <div className={styles.calculator}>
        <Display displayValue={calVal} />
        <ButtonsContainer onButtonClick={onButtonClick} />
      </div>
    </div>
  );
}

export default App;



