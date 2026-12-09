import { useEffect, useState} from "react";
import { useParams, Link } from "react-router-dom";
import loading from "../assets/loadimg.gif";

export const ProductDetails = ({cartItems, setCartItems})=>{
    let [product, setProduct] = useState({});
    let params = useParams();
    let[load,setLoad]=useState(false);

    useEffect(()=>{
        setLoad(true);
        fetch(`https://fakestoreapi.com/products/${params.id}`)
        .then(response => response.json())
        .then(data => {setProduct(data);setLoad(false);})
    },[params.id])

    const addTocart = (product) => {
        let productWithQuantity={...product,quantity:1};
        let arr=[...cartItems];
        arr.push(productWithQuantity);
        setCartItems(arr);
    }
    return(<>
       {load?<p><img src={loading} height="50" width="50"/></p>:''}
       <div class="pdetails"><img src={product.image} alt="no image"/>
                    <p class="title">{product.title}</p>
                    <p>{product.description}</p>
                    <p>Price {product.price}</p>
                    <p>Rating {product.rating?.rate}</p>
                    <p>Count {product.rating?.count}</p>
                    <p><input type="button" value="Add to Cart" onClick={() => addTocart(product)} disabled={cartItems.some(item=>item.id===product.id)}/></p>
               </div>
    </>)
}