import {Button, Drawer, SwipeableDrawer} from "@mui/material"
import { useState } from "react"

function UiLibraryDemo(){

    let [drawerOpen,setDrawerOpen] = useState(false)

    function handleDrawerOpen(){
       setDrawerOpen(true)
    }

    return<>
    <button>Hello World</button>
    <Button variant="contained" color="error" onClick={handleDrawerOpen}>Open</Button>
    <SwipeableDrawer open={drawerOpen} onClose={()=>setDrawerOpen(false)}>

        <Button>Close</Button>
    </SwipeableDrawer>
    </>
}

export default UiLibraryDemo