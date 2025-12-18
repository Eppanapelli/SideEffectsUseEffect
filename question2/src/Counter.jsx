import React, {useEffect, useState} from "react";
function Counter(){
    const [count, setCount]=useState(0);

    useEffect(()=>{
        if(count !==0 && count%3===0){
            alert(`The current number ${count} is divisible by 3`);
        }
    },[count]);

    return(
        <div id="container">
            <h2>Counter</h2>
            <p>Count: {count}</p>
            <button id="btn" onClick={()=>setCount(count+1)}>COUNT</button>
        </div>
    )
}
export default Counter;