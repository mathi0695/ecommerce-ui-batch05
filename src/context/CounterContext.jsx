import { createContext, useState } from "react";

export const CounterContext = createContext()


export const CounterProvider = ({children})=>{

    let [count, setCount]= useState(0)

    // function incrementCount(){
    //     count = count+1
    //     setCount(count)
    // }
    return <CounterContext.Provider value={{count,setCount}}>
        {children}
    </CounterContext.Provider>
}