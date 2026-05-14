import { useState } from "react";
import { evaluate } from "mathjs";

const ASSETS = {
  "0": "/src/assets/hero=0",
  "1": "https://via.placeholder.com/40x40?text=1",
  "2": "https://via.placeholder.com/40x40?text=2",
  "3": "https://via.placeholder.com/40x40?text=3",
  "4": "https://via.placeholder.com/40x40?text=4",
  "5": "https://via.placeholder.com/40x40?text=5",
  "6": "https://via.placeholder.com/40x40?text=6",
  "7": "https://via.placeholder.com/40x40?text=7",
  "8": "https://via.placeholder.com/40x40?text=8",
  "9": "https://via.placeholder.com/40x40?text=9",
  ".": "https://via.placeholder.com/20x40?text=.",
  "+": "https://via.placeholder.com/40x40?text=+",
  "-": "https://via.placeholder.com/40x40?text=-",
};


export function Calculator() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const handleCalculate = () => {
    try {
      if (!input) return;
      setResult(evaluate(input).toString());
    } catch (error) {
      setResult("Error");
      console.error(error);
    }
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

  const handleDelete = () => setInput((prev) => prev.slice(0, -1));

  return (
    <div className="border-[10px] border-black grid shadow-md w-[360px] text-2xl font-bold">
      <div className="bg-[#FFFFFF] justify-center items-center flex h-[80px]">
      <span>Calculadora</span>
      </div>
      <div className="border-[5px] border-black bg-[#90EE90] text-white min-h-[180px] grow flex flex-col justify-end items-end p-8 gap-4">
        <span className="flex w-fit justify-self-end text-xl">{input}</span>
        <div className="flex justify-between w-full items-center text-5xl">
          <span>=</span>
          <span className="flex h-fit">{result}</span>
        </div>
      </div>
      <div className="bg-white grow h-[480px] grid grid-cols-5">
        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE] bg-[#FEFAE0]"
          onClick={handleClear}
        >
          C
        </button>
        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE] bg-[#E9EDC9] text-[#D4A373]"
          onClick={() => handleClick("+")}
        >
          +
        </button>

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE] bg-[#E9EDC9] text-[#D4A373]"
          onClick={() => handleClick("/")}
        >
          /
        </button>

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE] bg-[#E9EDC9] text-[#D4A373]"
          onClick={() => handleClick("-")}
        >
          -
        </button>

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE] bg-[#E9EDC9] text-[#D4A373]"
          onClick={() => handleClick("*")}
        >x
        </button>

        <div className="justify-center items-center bg-[#E9EDC9]" />

        <button
          className=" justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("1")}
        >
          1
        </button>
        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("2")}
        >
          2
        </button>
        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("3")}
        >
          3
        </button>

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("4")}
        >
          4
        </button>

        <div className="justify-center items-center bg-[#E9EDC9]" />

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("5")}
        >
          5
        </button>
        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("6")}
        >
          6
        </button>

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("7")}
        >
          7
        </button>
        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("8")}
        >
          8
        </button>
        
        <div className="justify-center items-center bg-[#E9EDC9] grid grid-cols-3" />

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("9")}
        >
          9
        </button>

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick("0")}
        >
          0
        </button>

      <div className="justify-center items-center bg-[#E9EDC9] grid grid-cols-3" />

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE]"
          onClick={() => handleClick(".")}
        >
          ,
        </button>      

        <button
          className="justify-center items-center hover:opacity-75 transition ease-in-out duration-300 hover:text-[#CCD5AE] bg-[#FEFAE0]"
          onClick={handleCalculate}
        >
          =
        </button>

      </div>
    </div>
  );
}