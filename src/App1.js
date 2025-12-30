import { useEffect, useState } from "react";
// import "./App.css";

function App1() {
  const [input, setInput] = useState(0);  // Source currency value
  const [fromcurr, setFromcurr] = useState(1);  // Default Dollar
  const [tocurr, setTocurr] = useState(1);      // Default Dollar
  const [finalcurr, setFinalcurr] = useState(0); // Target currency value

  // Handles the selection of source currency
  const selectFromCurrency = (e) => {
    setFromcurr(e.target.value);
  };

  // Handles the selection of target currency
  const selectToCurrency = (e) => {
    setTocurr(e.target.value);
  };

  // Currency conversion logic
  const convertCurrency = (from, to, value) => {
    const rates = {
      "1": { "2": 85, "3": 0.97 }, // Dollar
      "2": { "1": 0.012, "3": 0.011 }, // Indian Rupee
      "3": { "1": 1.03, "2": 88.45 }, // Euro
    };

    return rates[from][to] ? value * rates[from][to] : value;
  };

  // Handles the change in source currency input
  const handleInputChange = (e) => {
    const value = parseFloat(e.target.value);
    setInput(value);
  };

  // Effect to update target currency when input (source currency) changes
  useEffect(() => {
    const result = convertCurrency(fromcurr, tocurr, input);
    // Only update the final currency if it's different
    if (result !== finalcurr) {
      setFinalcurr(result);
    }
  }, [input, fromcurr, tocurr]);

  // Effect to update source currency when target currency changes
  useEffect(() => {
    const result = convertCurrency(tocurr, fromcurr, finalcurr);
    // Only update the input if it's different
    if (result !== input) {
      setInput(result);
    }
  }, [finalcurr, fromcurr, tocurr]);

  return (
    <div>
      <div id="flex" className="m-3">
        <select
          className="form-select selBox"
          value={fromcurr}
          onChange={selectFromCurrency}
        >
          <option value="1">Dollar</option>
          <option value="2">Indian Rupee</option>
          <option value="3">Euro</option>
        </select>
        <input
          type="number"
          value={input}
          onChange={handleInputChange}
        />
      </div>

      <div id="flex" className="m-3">
        <select
          className="form-select selBox"
          value={tocurr}
          onChange={selectToCurrency}
        >
          <option value="1">Dollar</option>
          <option value="2">Indian Rupee</option>
          <option value="3">Euro</option>
        </select>
        <input
          type="number"
          value={finalcurr}
          onChange={(e) => setFinalcurr(parseFloat(e.target.value))}
        />
      </div>
    </div>
  );
}

export default App1;
