import styles from "./ActionButton.module.css";

function ActionButton({ label, type = "primary", onClick }) {
  const base = "px-4 py-2 rounded-md font-medium transition";
  const stylesMap = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-black hover:bg-gray-300",
    danger: "bg-red-500 text-white hover:bg-red-600",
  };

  return (
    <button
      onClick={onClick}
      className={`${styles.button} ${base} ${stylesMap[type]}`}
    >
      {label}
    </button>
  );
}

export default ActionButton;
