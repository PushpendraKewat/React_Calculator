import styles from "./ButtonsContainer.module.css";

const ButtonsContainer = ({ onButtonClick }) => {
  const buttonNames = [
    "C",
    "1", "2", "+",
    "3", "4", "-",
    "5", "6", "*",
    "7", "8", "/",
    "=", "9", "0", ".",
  ];

  const getButtonClass = (name) => {
    if (name === "C") return `${styles.button} ${styles.clear}`;
    if (name === "=") return `${styles.button} ${styles.equals}`;
    if (["+", "-", "*", "/"].includes(name)) return `${styles.button} ${styles.operator}`;
    return styles.button;
  };

  return (
    <div className={styles.buttonsContainer}>
      {buttonNames.map((buttonName) => (
        <button
          key={buttonName}
          className={getButtonClass(buttonName)}
          onClick={() => onButtonClick(buttonName)}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};

export default ButtonsContainer;
