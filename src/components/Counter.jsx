import { Box, Button, CircularProgress, Typography } from "@mui/material"
import { useContext, useEffect, useState } from "react"
import ReactDOM from "react-dom"
import { CounterContext } from "../context/CounterContext"





function Counter(){

    function Alertuser(){


    return ReactDOM.createPortal(<Warning />,document.getElementById("popup"))
}

   function Warning(handleClick){

    
    return(
        <div style={{position:"fixed",top:"20%",left:"40%", transform:"translate(-50%,-50%)"}}>
            <Typography variant="h1">Dont go further, there may be expections ahead!!</Typography>
            <Button onClick={()=>setShowWarning(false)}>Ok</Button>
        </div>
    )
}



        // let {count,setCount} = useContext(CounterContext)
     let [count, setCount] = useState(0)
     let [isLoading, setLoading] =useState(false)

     let [showWarning,setShowWarning] = useState(false)


    const handleIncrement = ()=>{
        console.log("increment called")
        count= count+1
        setCount(count)
        console.log("count value is ", count)
    } 

    const handleDecrement = ()=>{
        count= count-1
        setCount(count)
    } 


    useEffect(()=>{
        //call to database
        console.log("counter is mounted",count)
    },[])

      useEffect(()=>{
        //call to database
        console.log("counter is updated")
        setLoading(true)
        setTimeout(()=>{
            setLoading(false)
        },1000)
        if(count>4){
            setShowWarning(true)
        }
    },[count])

        useEffect(()=>{

            return ()=>{
                console.log("counter is unmounted")

            }
        
    },[])

    

    if(count>5){
        console.log("is this called after 5?")
        return new Error("something went wrong")
    }

   
    return(
        <Box sx={{display:"flex",alignItems:"center",gap:"24px",margin:"50px"}}>
        <Button onClick={handleDecrement} variant="contained">decrement</Button>

        {isLoading?<CircularProgress/>:<Typography>{count}</Typography>}
        {showWarning?<Alertuser />:''}

        <Button  variant="contained" onClick={handleIncrement}>increment</Button>
        </Box>
    )
}
export default Counter