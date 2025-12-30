import { useEffect, useState } from "react";
import "./styles.css";
import { TrafficLight } from "./TrafficLight";





export default function TrafficSignal1() {
  const [color, setColor] = useState("red");
  const delays = [5, 3, 5];
const colors = ["red", "yellow", "green"];

const queueLight = (i, setColor) => { 
            setColor(colors[i]);

  if (i == delays.length - 1)
	  {
    return setTimeout(() => queueLight(0, setColor), delays[i] * 1000);
  }
  setTimeout(() => queueLight(i + 1, setColor), delays[i] * 1000);
};

  useEffect(() => queueLight(0, setColor),
  []);
  return (
    <div className="App">
      <TrafficLight color={color}></TrafficLight>
    </div>
  );
}

