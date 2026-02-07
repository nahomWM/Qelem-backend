import { useTheme } from "../../../context/ThemeContext";


 const Spinner = ({ size = 40 }) => {
  const { theme } = useTheme();
  return (
    <div
      style={{ borderTopColor: theme.colors.primary }}
      className={`w-${size} h-${size} border-4 border-gray-200 border-t-transparent rounded-full animate-spin mx-auto`}
    />
  );
};

export default Spinner;
