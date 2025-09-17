import { useState } from "react"
import "../App.css"
import {products} from "../Navlink/project.js"

export const Home = ({setCart}) => {
    const[search, setSearch] = useState("");
    // const[cart,setCart]= useState([]);

    const searchBar = products.filter((curr)=> curr.name.toLowerCase().includes(search.toLowerCase()) );
    const addTocart = (value) => {
        setCart((prev)=> [...prev,value])
    };

 
    
    return(
        <>
         <div className="home-cantaner">
            <div className="inputField">
               <input className="inputbar" type="text" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)}/>
            </div>
            
            <ul className="product" >
                {searchBar.length === 0 && <p>Result Not found</p>}
                { 
                    searchBar.map((item,index) => {
                        return <li className="product-work" key={index}>
                            <figure>
                                <img src={item.image} alt="img" height="50px" />
                            </figure>
                            <h2>{item.name}</h2>
                            <p>rating - {item.rating}</p>
                            <p>Rs /- {item.price}</p>
                            <button className="addBtn" onClick={()=> addTocart(item)}>Add to Cart</button>
                        </li>
                    })
                }
            </ul>
         </div>
        </>
    )
}


