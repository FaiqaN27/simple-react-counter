import { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { RiSubtractLine } from "react-icons/ri";
import { BiReset } from "react-icons/bi";

const Counter = () => {
  const [value, setValue] = useState(0);

  const addValue = () => setValue(value + 1);
  const subValue = () => value > 0 && setValue(value - 1);
  const resetValue = () => setValue(0);

  return (
    <div className="counter-wrapper">
      <div className="counter-card">
        <h1 className="main-heading">Counter</h1>
        <span className="counter-number">{value}</span>

        <div className="counter-buttons">
          <button className="icon-btn add" onClick={addValue}>
            <IoMdAdd />
          </button>
          <button className="icon-btn subtract" onClick={subValue}>
            <RiSubtractLine />
          </button>
          <button className="icon-btn reset" onClick={resetValue}>
            <BiReset />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
