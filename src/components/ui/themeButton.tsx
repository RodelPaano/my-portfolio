import { useTheme } from "@/context/ThemeContext";

const ThemeButton = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    if (theme.background.includes("white")) {
      setTheme({
        background: "bg-gradient-to-r from-purple-500 to-pink-500",
        textColor: "text-white",
        buttonColor: "bg-white text-purple-600",
      });
    } else {
      setTheme({
        background: "bg-white",
        textColor: "text-black",
        buttonColor: "bg-blue-500 text-white",
      });
    }
  };

  return (
    <button
      className={`${theme.buttonColor} px-4 py-2 rounded shadow-lg transition-all hover:scale-105`}
      onClick={toggleTheme}
    >
      Theme
    </button>
  );
};

export default ThemeButton;
