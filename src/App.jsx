import { useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Button, { ButtonNew } from './Button'
import ProductCard from './ProductCard'
import UiLibraryDemo from './UiLibrary'
import Header from './components/Header'
import Footer from './components/Footer'
import Content from './components/Content'
import { CircularProgress } from '@mui/material'
import Login from './pages/Login'
import { LoginContext } from './context/LoginContext'

function App() {

  let[cartValue,setCartValue]=useState(0)
  let {isLoggedin} = useContext(LoginContext)

       
  // go to database and get list of names

  let product1={
    image:"https://m.media-amazon.com/images/I/71JGCn1z1TL._AC_UY436_FMwebp_QL65_.jpg",
    title:"iphone 17 pro",
    price:"₹150000"
  }


  let product2 = {
    image:"https://m.media-amazon.com/images/I/71rs4Aer71L._AC_UY436_FMwebp_QL65_.jpg",
    title:"samsung s24 ultra",
    price:"₹135000"
  }

  let product3 = {
    image:"https://m.media-amazon.com/images/I/417odtnpERL._SY300_SX300_QL70_FMwebp_.jpg",
    title:"one plus 10G",
    price:"₹45000"
  }

  let listOfProducts = [product1,product2,product3]



  // let cartValue = 0
  function handleClick(){
    cartValue = cartValue+1
    console.log(cartValue)
    setCartValue(cartValue)
  }




  return (
   <>
{isLoggedin?<>
 <Header/>
    <Content />
    <Footer/>

</>:<Login/>}
   
   </>
  )
}

export default App
