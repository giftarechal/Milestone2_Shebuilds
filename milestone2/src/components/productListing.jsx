import { useEffect, useState} from "react";
import { useParams, Link, data, useNavigate } from "react-router-dom";
import loading from "../assets/loadimg.gif";
export const ProductListing = ()=>{
    let [products, setProducts] = useState([]);   
    let params = useParams();  
    let [load,setLoad]=useState(false);
    useEffect(()=>{
        console.log(params.category);
        setLoad(true);
        if(params.category){
            fetch(`https://fakestoreapi.com/products/category/${params.category}`)
            .then(response=>response.json())
            .then(data=>{setProducts(data);setLoad(false);})
        }else{
            fetch("https://fakestoreapi.com/products?limit=6&sort=desc")
            .then(response=>response.json())
            .then(data=>{setProducts(data);setLoad(false);})
        }
    },[params.category])

    return(<>
        <h2>Product Listing</h2>
        {load?<p><img src={loading} height="50" width="50"/></p>:''}
       <section id="gallary">
           {products.map(product=><div><img src={product.image} alt="no image"/>
               <ul>
                     <li>{product.title}</li>
                     <li>Price:Rs.{product.price}</li>
                     <li>Rating:{product.rating?.rate}</li>
                     <li><Link to={`/product/${product.id}`}>View Details</Link></li>
               </ul>
           </div>)}
       </section>
    </>)
}