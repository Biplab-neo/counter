

import { useState } from "react"


export function Counter () {

    const [count,setCount] = useState(0);
    const [color,setColor] = useState("");

    const increase = () => {

        setCount(count+1)
        setColor("text-[#16a34a]")
    }

    

    const decrese = () => {

        setCount(count-1)
        setColor("text-[#b91c1c]")
    }

    const reset = () => {
        
        setCount(count-count)
        setColor("")
    }


    
    
    return(

        <>
        <div>
            <h1 className={`text-center text-[80px] font-bold py-2.5 ${color}`}>{count}</h1>
            <div className="text-center py-1.5">
                <button className="w-[200px] py-[20px] mx-[10px] bg-[#9ca3af]" onClick={increase}>+</button>
                <button className="w-[200px] py-[20px] mx-[10px] bg-[#9ca3af]" onClick={decrese}>-</button>
                <button className="w-[200px] py-[20px] mx-[10px] bg-[#9ca3af]" onClick={reset}>reset</button>
            </div>
        </div>
        </>
    )
}



