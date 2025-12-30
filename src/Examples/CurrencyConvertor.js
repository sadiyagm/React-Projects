import React ,{ useEffect, useState } from "react";




function CurrencyConvertor() {
  //1.hoks

  const [input, setinput] = useState(0);
  const [fromcurr, setfromcurr] = useState(0);
  const [tocurr, setTocurr] = useState(0);
  const [finalcurr, setfinalcurr] = useState(0);

  //2.fun defn

  const selectFromCurrency = (e) => {
    setfromcurr(e.target.value);
    console.log(e.target.value);
  };
  const selectToCurrency = (e) => {
    setTocurr(e.target.value);

    console.log(e.target.value);
  };

  const convDollr = (dropDown, value, setterfun) => {
    if (dropDown === "2") {
      setterfun(value * 85);
    }
    if (dropDown === "3") {
      setterfun(value * 0.97);
    }
  };

  const convInr = (dropDown, value, setterfun) => {
    if (dropDown === "1") {
      setterfun(value * 0.012);
    }
    if (dropDown === "3") {
      setterfun(value * 0.011);
    }
  };

  const convEuro = (dropDown, value, setterfun) => {
    if (dropDown === "1") {
      setterfun(value * 1.03);
    }
    if (dropDown === "2") {
      setterfun(value * 88.45);
    }
  };

  const selectinputval = (e) => {
    console.log(e.target.value);
    setinput(parseFloat(e.target.value));
    // if (fromcurr === "1") {
    //   convDollr();
    // }
    // if (fromcurr === "2") {
    //   convInr();
    // }
    // if (fromcurr === "3") {
    //   convEuro();
    // }
  };
  useEffect(() => {
    if (tocurr === "1") {
      convDollr(fromcurr, finalcurr, setinput);
    }
    if (tocurr === "2") {
      convInr(fromcurr, finalcurr, setinput);
    }
    if (tocurr === "3") {
      convEuro(fromcurr, finalcurr, setinput);
    }
  }, [finalcurr]);

  useEffect(() => {
    if (fromcurr === "1") {
      convDollr(tocurr, input, setfinalcurr);
    }
    if (fromcurr === "2") {
      convInr(tocurr, input, setfinalcurr);
    }
    if (fromcurr === "3") {
      convEuro(tocurr, input, setfinalcurr);
    }
  }, [input]);

  // useEffect(() => {
  //   if (fromcurr === "1") {
  //       convDollr();
  //     }
  //     if (fromcurr === "2") {
  //       convInr();
  //     }
  //     if (fromcurr === "3") {
  //       convEuro();
  //     }
  // }, [fromcurr, tocurr]);

  //3.return
  return (
    <div>
      <div id="flex" className="m-3 ">
        <select
          className="form-select selBox"
          aria-label="Small select example"
          onChange={(e) => {
            selectFromCurrency(e);
          }}
        >
          <option selected>Select currency</option>
          <option value="1"> $Dollar</option>
          <option value="2">Indian-Rupee</option>
          <option value="3">Euro</option>
        </select>
        <input
          type="number"
          id="input1"
          value={input}
          onChange={(e) => {
            selectinputval(e);
          }}
        />
      </div>

      <div id="flex" className="m-3 ">
        <select
          className="form-select selBox"
          aria-label="Default select example"
          onChange={(e) => {
            selectToCurrency(e);
          }}
        >
          <option selected>Select currency</option>
          <option value="1">$Dollar</option>
          <option value="2">Indian Rupee</option>
          <option value="3">Euro</option>
        </select>
        <input
          type="number"
          id="input"
          value={finalcurr}
          onChange={(e) => {
            setfinalcurr(e.target.value);
          }}
        ></input>
      </div>
    </div>
  );
}

export default CurrencyConvertor;
