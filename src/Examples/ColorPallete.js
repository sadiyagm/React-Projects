import React, { useState } from 'react'

export default function ColorPallete() {
    const [palettes, setPalettes] = useState([]);
    const [copiedColor, setCopiedColor] = useState(null);
    const [paletteStates, setPaletteStates] = useState([]);
    const [rotation, setRotation] = useState(Array(8).fill(0)); // Initialize rotation to 0 for all palettes
  
    const generateRandomMatchingColors=()=>{

        const basecolors=[
            genertatorColor(),
            genertatorColor(),
            genertatorColor(),
            genertatorColor(),
            genertatorColor()
        ];
        console.log(basecolors)
        const generatedPalette=basecolors.map((baseColor)=>{
     console.log(baseColor)
     const colorVariations = [
        baseColor,
        shadeColor(baseColor, -20),
        shadeColor(baseColor, 20),
      ];
        })
        setPaletteStates((prevStates) => [...prevStates, true]);
    setPalettes((prevPalettes) => [...prevPalettes, generatedPalette]);
    setRotation((prevRotation) => [...prevRotation, 0]);
    }

    function shadeColor(color, percent) {
        const num = parseInt(color.slice(1), 16);
        const amt = Math.round(2.55 * percent);
        const R = (num >> 16) + amt;
        const G = ((num >> 8) & 0x00ff) + amt;
        const B = (num & 0x0000ff) + amt;
    
        const newColor = `#${((1 << 24) | (R << 16) | (G << 8) | B)
          .toString(16)
          .slice(1)}`;
        return newColor;
      }

    function genertatorColor(){
        return `${Math.floor(Math.random() * 16777215).toString(16)}`;
    }

  return (
    <div className="p-8 flex items-center flex-col">
        <nav className="sticky top-8">
        <button
          className="bg-blue-500 hover:bg-blue-700 hover:scale-105 active:scale-90 text-white shadow-xl hover:shadow-[0_10px_20px_-10px_rgba(0,0,0,1)] font-bold py-2 px-4 mb-4 transition-all duration-300"
          onClick={generateRandomMatchingColors}
          type="button"
        >
          Generate 8-Color Palette
        </button>
      </nav>

        </div>
  )
}
