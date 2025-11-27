import { useState } from "react"
import ProductCard from "../ProductCard"
import { Button, TextField } from "@mui/material"
import {useDispatch, useSelector} from "react-redux"
import { addProduct } from "../redux/HomeSlice"

function Home(){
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

  let [newProduct,setNewProduct]=useState({})

//   let [products, setProducts] = useState(listOfProducts)

 const products = useSelector(state=>state.home.products)


//   function handleClick(){
//         console.log(products)
//         products.push(newProduct)
//         console.log(products)
//         setProducts([...products])
//   }
const dispatch = useDispatch()

function handleClick(){
    dispatch(addProduct(newProduct))
}

  function handleonChange(event){

    if(event.target.id=="title"){
        newProduct.title=event.target.value;
    }else if(event.target.id=="price"){
        newProduct.price=event.target.value
    }else {
        newProduct.image=event.target.value
    }
      
  }


    return(<>
    {products.map((item)=>{
        return <ProductCard price={item.price} title={item.title} image={item.image}></ProductCard>
    })}
   

    <TextField id="title" label="product title" value={newProduct.title} onChange={(event)=>handleonChange(event)}></TextField>
    <TextField id="price" label="product price" value={newProduct.price} onChange={(event)=>handleonChange(event)}></TextField>
    <TextField id="image"  label="product image url" value={newProduct.image} onChange={(event)=>handleonChange(event)}></TextField>
     <Button variant="contained" onClick={handleClick}> add product</Button>
    
    </>)
}

export default Home