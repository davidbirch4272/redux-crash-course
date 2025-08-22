import React from "react";
import Counter2 from "./Counter2";
import { useSelector } from "react-redux";

function Counter() {

    const count = 0
    

    const count2 = useSelector(state => {
        console.log(state)
    })

  return (
    <div>
      <h1>Count is {count} </h1>
      <button>
        Increment
      </button>      
      <button>
        Decrement
      </button>
      <Counter2 />
    </div>
  );
}
export default Counter;
