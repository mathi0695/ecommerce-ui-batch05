import { Box, Button, TextField, Typography } from "@mui/material"

import LoginBackground from "../assets/login_background.png"

import Hero from "../assets/hero.png"
function Login() {
    return <>
        <Box style={{ backgroundColor: "#FFD1B0", width: "100%", height: "100vh" }}>
            <img src={LoginBackground} style={{ width: "45%", bottom: "0px", position: "absolute", left: "-5%" }}></img>

            <Box style={{
                backgroundColor: "#FEDCC566",
                display: "flex",

                height: "60%",
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%,-50%)",
                width: "70%"
            }}> 


                <Box style={{
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: "80%",
                    minWidth:"50%"

                }}>
                    <Typography>your Logo</Typography>
                    <Typography variant="h4">Login</Typography>

                    <TextField id="outlined-basic" label="Email" variant="outlined" />

                    <TextField id="outlined-basic" label="password" variant="outlined" />

                    <Typography>forgot password?</Typography>
                    <Button variant="contained">Sign in</Button>


                </Box>

                <img src={Hero} style={{
                    maxWidth: "100%",
                    height: "auto",
                    objectFit: "contain"
                }}></img>

            </Box>

        </Box>
    </>
}
export default Login