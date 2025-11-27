
import { Box, Button, TextField, Typography } from "@mui/material";
import LoginBg from "../assets/login_background.png";
import Hero from "../assets/hero.png";
import { useContext, useState } from "react";
import { LoginContext } from "../context/LoginContext";

function Login() {

  let [email, setEmail] = useState()
  let [password, setPassword] = useState()

  let {setLoggedIn} = useContext(LoginContext)


  function handleSignin() {

    // go to bacxkend check the database if the email and password match
    if (email == "mathi@yalabs.tech" && password == "admin") {
      //login and navigate to home page     
        localStorage.setItem("isLoggedin",true)
          setLoggedIn(true)
    } else {
      alert("credentaials are invalid")
    }
  }

  function onChange(event) {
    if (event.target.type == "password") {
      setPassword(event.target.value)
    } else {
      setEmail(event.target.value)
    }
    console.log(email, password)
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        backgroundColor: "#FFD6BB",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <Box
        component="img"
        src={LoginBg}
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          width: "50%",
          opacity: 0.7,
          pointerEvents: "none",
        }}
      />

      {/* Main Card */}
      <Box
        sx={{
          width: "80%",
          maxWidth: "1100px",
          height: "70%",
          backgroundColor: "rgba(255, 255, 255, 0.3)",
          borderRadius: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "40px",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* LEFT - LOGIN CARD */}
        <Box
          sx={{
            width: "40%",
            backgroundColor: "rgba(255,255,255,0.7)",
            borderRadius: "20px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            gap: 2,
            boxShadow: "0px 4px 20px rgba(0,0,0,0.08)",
          }}
        >
          <Typography sx={{ color: "#E06D2F", fontWeight: 500 }}>
            Your logo
          </Typography>

          <Typography
            sx={{
              fontSize: "32px",
              fontWeight: 700,
              marginBottom: "10px",
              color: "#333",
            }}
          >
            Login
          </Typography>

          <TextField label="Email" fullWidth value={email} onChange={onChange} />
          <TextField type="password" label="Password" fullWidth onChange={onChange} />

          <Typography
            sx={{
              textAlign: "right",
              fontSize: "14px",
              color: "#5c5c5c",
              cursor: "pointer",
            }}
          >
            Forgot Password?
          </Typography>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#D76635",
              height: "45px",
              borderRadius: "8px",
            }}
            onClick={handleSignin}
          >
            Sign In
          </Button>

          <Typography sx={{ textAlign: "center", color: "#444" }}>
            Or Continue With
          </Typography>

          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              gap: 2,
            }}
          >
            <Box
              sx={{
                width: "40px",
                height: "40px",
                backgroundColor: "#fff",
                borderRadius: "50%",
                boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              }}
            />

            <Box
              sx={{
                width: "40px",
                height: "40px",
                backgroundColor: "#fff",
                borderRadius: "50%",
                boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              }}
            />

            <Box
              sx={{
                width: "40px",
                height: "40px",
                backgroundColor: "#fff",
                borderRadius: "50%",
                boxShadow: "0 2px 10px rgba(0,0,0,0.15)",
              }}
            />
          </Box>

          <Typography sx={{ textAlign: "center", marginTop: 1 }}>
            Don’t have an account?{" "}
            <span style={{ color: "#D76635", cursor: "pointer" }}>
              Register for free
            </span>
          </Typography>
        </Box>

        {/* RIGHT - HERO IMAGE */}
        <Box
          component="img"
          src={Hero}
          sx={{
            width: "45%",
            height: "auto",
            objectFit: "contain",
          }}
        />
      </Box>
    </Box>
  );
}

export default Login;