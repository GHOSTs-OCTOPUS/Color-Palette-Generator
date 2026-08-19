// useState manages component state.
// useEffect handles side effects (e.g., updating theme).
// IoIosArrowDropdownCircle: Used as a toggle icon for expanding/collapsing palettes.
// BsSun, BsMoon: Icons for light and dark mode toggling.
import React, { useState, useEffect } from "react";
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { BsSun, BsMoon } from "react-icons/bs";

// Defines the ColorPaletteGenerator functional component.
const ColorPaletteGenerator = () => {
  // palettes: Stores all color palettes.
  // setPalettes: Updates the palettes state.
  // Initially, palettes is an empty array.
  const [palettes, setPalettes] = useState([]);

  // darkMode: Boolean state to track whether dark mode is enabled.
  // localStorage.getItem("theme"): Retrieves the previously selected theme ("dark" or "light").
  // If "dark", the initial state is set to true.
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  // id: Unique identifier for the palette.
  // colors: Array of 8 colors, each containing:
  // baseColor: A random color.
  // shadeColor(baseColor, -20): A darker version.
  // shadeColor(baseColor, 20): A lighter version.
  // expanded: true: Indicates whether the palette is initially expanded.
  const generateRandomMatchingColors = () => {
    const newPalette = {
      id: palettes.length + 1,
      colors: Array(8)
        .fill(null)
        .map(() => {
          const baseColor = getRandomColor();
          return [
            baseColor,
            shadeColor(baseColor, -20),
            shadeColor(baseColor, 20),
          ];
        }),
      expanded: true,
    };

    setPalettes((prev) => [...prev, newPalette]);
  };

  const deletePalette = (id) => {
    setPalettes((prev) => prev.filter((palette) => palette.id !== id));
  };

  const togglePalette = (id) => {
    setPalettes((prev) =>
      prev.map((palette) =>
        palette.id === id
          ? { ...palette, expanded: !palette.expanded }
          : palette
      )
    );
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="p-8 flex flex-col items-center bg-gray-100 dark:bg-gray-900 min-h-screen transition-all">
      {/* Dark Mode Toggle Button */}
      <button
        className="absolute top-4 right-4 bg-gray-300 dark:bg-gray-700 p-2 rounded-full"
        onClick={toggleTheme}
      >
        {darkMode ? (
          <BsSun className="text-yellow-500" />
        ) : (
          <BsMoon className="text-gray-800" />
        )}
      </button>

      <button
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 mb-4 transition-all duration-300 rounded-lg"
        onClick={generateRandomMatchingColors}
      >
        Generate 8-Color Palette
      </button>

      {palettes.map((palette) => (
        <Palette
          key={palette.id}
          palette={palette}
          togglePalette={togglePalette}
          deletePalette={deletePalette}
          copyToClipboard={copyToClipboard}
        />
      ))}
    </div>
  );
};

const Palette = ({
  palette,
  togglePalette,
  deletePalette,
  copyToClipboard,
}) => {
  return (
    <div className="mb-8 w-full md:w-[50vw] p-4 border rounded-lg shadow-md bg-white dark:bg-gray-800 dark:text-white">
      <div className="flex justify-between items-center">
        <h2
          className="text-lg font-semibold cursor-pointer flex items-center"
          onClick={() => togglePalette(palette.id)}
        >
          <IoIosArrowDropdownCircle
            className="text-2xl mr-2 transition-transform duration-300"
            style={{
              transform: `rotate(${palette.expanded ? "-90deg" : "0deg"})`,
            }}
          />
          Palette {palette.id}
        </h2>
        <button
          className="text-red-500 dark:text-red-400 hover:underline font-semibold"
          onClick={() => deletePalette(palette.id)}
        >
          Delete
        </button>
      </div>

      <div
        className={`grid grid-cols-4 gap-4 mt-4 transition-all duration-300 ${
          palette.expanded ? "opacity-100 h-auto" : "opacity-0 h-0"
        }`}
      >
        {palette.colors.map((colors, index) => (
          <ColorSwatch
            key={index}
            color={colors[0]}
            copyToClipboard={copyToClipboard}
          />
        ))}
      </div>
    </div>
  );
};

const ColorSwatch = ({ color, copyToClipboard }) => {
  return (
    <div className="flex flex-col items-center">
      <div
        className="w-16 h-16 rounded-full cursor-pointer transition-transform duration-300 hover:scale-105 border dark:border-gray-700"
        style={{ backgroundColor: color }}
        onClick={() => copyToClipboard(color)}
      />
      <span
        className="mt-2 cursor-pointer text-gray-700 dark:text-gray-300"
        onClick={() => copyToClipboard(color)}
      >
        {color}
      </span>
    </div>
  );
};

// Utility Functions
const getRandomColor = () => {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, "0")}`;
};

const shadeColor = (color, percent) => {
  let num = parseInt(color.slice(1), 16);
  let amt = Math.round(2.55 * percent);
  let R = Math.min(255, Math.max(0, (num >> 16) + amt));
  let G = Math.min(255, Math.max(0, ((num >> 8) & 0x00ff) + amt));
  let B = Math.min(255, Math.max(0, (num & 0x0000ff) + amt));

  return `#${((1 << 24) | (R << 16) | (G << 8) | B).toString(16).slice(1)}`;
};

export default ColorPaletteGenerator;
