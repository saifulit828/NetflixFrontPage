import { useState } from "react";

const CalApp2 = () => {
  const [input, setInput] = useState("");

  // Number + operator input
  const handleClick = (value) => {
    setInput(input + value);
  };

  // Clear all
  const clear = () => {
    setInput("");
  };

  // Delete last
  const del = () => {
    setInput(input.slice(0, -1));
  };

  // Calculate
  const calculate = () => {
    try {
      // evaluate math expression
      setInput(eval(input).toString());
    } catch(error) {
      setInput("Error", error);
    }
  };

  // Buttons arranged in grid
  const keys = [
    ["7", "8", "9", "/"],
    ["4", "5", "6", "*"],
    ["1", "2", "3", "-"],
    ["0", ".", "=", "+"],
  ];

  return (
    <div className="w-[300px] bg-[#222] mt-[30px] rounded-[5px] shadow-2xl p-4">
      {/* Display */}
      <div>
        <input
          type="text"
          value={input}
          readOnly
          className="outline-0 w-full py-[12px] rounded-[5px] pl-[10px] bg-[#000] text-white mb-[15px] text-right text-[20px]"
        />
      </div>

      {/* AC + DEL */}
      <div className="grid grid-cols-2 gap-2 mb-3">
        <button
          onClick={clear}
          className="bg-red-600 text-white py-3 rounded-md font-semibold" style={{background: "red"}}
        >
          AC
        </button>
        <button
          onClick={del}
          className=" text-white py-3 rounded-md font-semibold" style={{background: "orange"}}
        >
          DEL
        </button>
      </div>

      {/* All Keys */}
      <div className="grid grid-cols-4 gap-3">
        {keys.flat().map((key, index) => (
          <button
            key={index}
            onClick={() =>
              key === "=" ? calculate() : handleClick(key)
            }
            className={`py-3 rounded-md text-white text-[18px] 
              ${
                ["+", "-", "*", "/"].includes(key)
                  ? "bg-blue-600"
                  : key === "="
                  ? "bg-green-600 col-span-1"
                  : "bg-[#333]"
              }`}
          >
            {key}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CalApp2;
