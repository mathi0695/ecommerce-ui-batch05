import Reactlogo from '../src/assets/react.svg'
import './ProductCard.css'
function ProductCard({image,title,price}){
    return (
    <div style={{display:"flex",flexDirection:"row",gap:"20px"}}>
    <img  style={{minWidth:"250px",maxWidth:"250px"}} src={Reactlogo}></img>
    <div>
        <h1>{title}</h1>
    <p>{price}</p>
        <button className="amazon">add to cart</button>

    </div>
    
    </div>)
}
export default ProductCard