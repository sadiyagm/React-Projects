import React, { useState } from 'react'
import './App.css';


const DEFAULT_OPTIONS = [
    {
      name: 'Brightness',
      property: 'brightness',
      value: 100,
      range: {
        min: 0,
        max: 200
      },
      unit: '%'
    },
    {
      name: 'Contrast',
      property: 'contrast',
      value: 100,
      range: {
        min: 0,
        max: 200
      },
      unit: '%'
    },
    {
      name: 'Saturation',
      property: 'saturate',
      value: 100,
      range: {
        min: 0,
        max: 200
      },
      unit: '%'
    },
    {
      name: 'Grayscale',
      property: 'grayscale',
      value: 0,
      range: {
        min: 0,
        max: 100
      },
      unit: '%'
    },
    {
      name: 'Sepia',
      property: 'sepia',
      value: 0,
      range: {
        min: 0,
        max: 100
      },
      unit: '%'
    },
    {
      name: 'Hue Rotate',
      property: 'hue-rotate',
      value: 0,
      range: {
        min: 0,
        max: 360
      },
      unit: 'deg'
    },
    {
      name: 'Blur',
      property: 'blur',
      value: 0,
      range: {
        min: 0,
        max: 20
      },
      unit: 'px'
    }
  ]

export default function Photoshop() {
    const [selectedOptionIndex, setSelectedOptionIndex] = useState(0)
    const [options, setOptions] = useState(DEFAULT_OPTIONS)
    const selectedOption = options[selectedOptionIndex]
  

      

    function getImageStyle() {
        const filters = options.map(option => {
          return `${option.property}(${option.value}${option.unit})`
        })
       // console.log(filters)
    
        return { filter: filters.join(' ') }

      }



     const handleClick =(index) =>{
        setSelectedOptionIndex(index)
        console.log(index,selectedOptionIndex)
     }
     function handleSliderChange(e) {

    
        setOptions((prev)=>{
             return prev.map((cv,idx)=>{
                console.log(idx,'',selectedOptionIndex)
                if(idx!=selectedOptionIndex) {
                    return cv
                }
                else{
                    return {...cv,value:e.target.value}
                    console.log(e.target.value)
                }
             })
        })
      }

  return (
    <div className="container">
        <div className="main-image" style={getImageStyle()} />
        <div className="sidebar">
        {options.map((option, index) => {
          return (
           <button  key={index} className={`sidebar-item ${index === selectedOptionIndex ? '.active' : ''}`}
           onClick={() => handleClick(index)}
           >{option.name}</button>
       ) })
       }

<div className="slider-container">
      <input
        type="range"
        className="slider"
        min={selectedOption.range.min}
        max={selectedOption.range.max}
        value={selectedOption.range.value}
        onChange={handleSliderChange}
      />
    </div>
      </div>
        </div>
  )
}
