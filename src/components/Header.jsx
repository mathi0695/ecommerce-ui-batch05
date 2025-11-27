import { AppBar, Badge, Box, Button, Menu, MenuItem, Toolbar, Typography } from "@mui/material"
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import LocalMallIcon from '@mui/icons-material/LocalMall';
import MenuIcon from '@mui/icons-material/Menu';
import { Link } from "react-router-dom";
import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";
import LogoutIcon from '@mui/icons-material/Logout';
import { LoginContext } from "../context/LoginContext";



function Header(){

    let {setLoggedIn}=useContext(LoginContext)


    function logout(){
        localStorage.setItem("isLoggedin",false)
        setLoggedIn(false)
    }
    let {count} = useContext(CounterContext)
    return (<>
    <AppBar position="static">
        <Toolbar style={{background:"white",display:"flex",justifyContent:"space-between"}}>
            <Typography variant="h6" color="black">NorthStar</Typography>


            <Box>
                <Button style={{background:"white",color:"black"}}><Link to={"/home"}>Home</Link></Button>
              <Button style={{background:"white",color:"black"}}>About us</Button>
              <Button style={{background:"white",color:"black"}}>Contact</Button>
           
           </Box>

        <Box style={{display:"flex",gap:"26px"}}>
            <LogoutIcon style={{color:"black"}} onClick={logout}/>
            <PersonOutlineIcon style={{color:"black"}}/>
            <Badge badgeContent={count} color="primary" max={count}>
                    <LocalMallIcon style={{background:"white",color:"black"}}/>
            </Badge>
            
            <MenuIcon style={{background:"white",color:"black"}}/>

        </Box>
              


        </Toolbar>

    </AppBar>
    
    </>)
}
export default Header