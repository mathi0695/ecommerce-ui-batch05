import { Box, Typography } from "@mui/material"
import Home from "./Home"
import Aboutus from "./Aboutus"
import Contact from "./Contact"
import { Route, Routes } from "react-router-dom"
import Counter from "./Counter"
import {ErrorBoundary} from "react-error-boundary"
import FallbackComponent from "./ErrorPage"


function Content(){
    return(<Box style={{minHeight:"50vh"}}>

        <Routes>
            <Route path="/" element={
                
                
                    <Counter/>
                
                
                }></Route>
            <Route path="/home" element={<Contact/>}></Route>
            <Route path="/aboutus" element={<Aboutus/>}></Route>
            <Route path="/contact" element={<Contact/>}></Route>

        </Routes>

    </Box>)
}
export default Content