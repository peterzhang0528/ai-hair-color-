
import React from 'react';
import { type HairColor } from '../types';

interface ColorPaletteProps {
  colors: HairColor[];
  selectedColor: HairColor | null;
  onColorSelect: (color: HairColor) => void;
}

export const ColorPalette: React.FC<ColorPaletteProps> = ({ colors, selectedColor, onColorSelect }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-center text-indigo-400">2. Select a Hair Color</h2>
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
        {colors.map((color) => (
          <div key={color.name} className="flex flex-col items-center gap-2">
            <button
              onClick={() => onColorSelect(color)}
              className={`w-12 h-12 rounded-full ${color.tailwindClass} border-2 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 ${selectedColor?.name === color.name ? 'border-white scale-110' : 'border-transparent hover:border-gray-400'}`}
              title={color.name}
              style={{ backgroundColor: color.hex }}
            />
            <span className={`text-xs text-center transition-colors ${selectedColor?.name === color.name ? 'text-white font-semibold' : 'text-gray-400'}`}>
              {color.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
