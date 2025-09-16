import { useEffect, useState } from "react";
import "../index.css"
const API = "https://www.themealdb.com/api/json/v1/1/categories.php";
export const Home = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const[loading,setLoading] = useState(true);
  const[error,setError] = useState(null);

  useEffect(() => {
    const apiData = () => {
      fetch(API)
        .then((res) => res.json())
        .then((data) => {setData(data.categories), setLoading(false);})
        .catch((error) => {console.log(error), setError(error)});
         
    };
    apiData();
    
  }, []);
  console.log(data);

  const nameSearch = data.filter((value)=> value.strCategory.toLowerCase().includes(search.toLocaleLowerCase()))
if(loading){
  return( <h1 className="loading">Loading...</h1>
)}
if(error){
  return(
    <h1>error.message();
    </h1>
  )
}
  return (
    <>
     <div className="home-hader">
    <input type="text" placeholder="Search by meal name" value={search} onChange={(e)=> setSearch(e.target.value)} />
     </div>
      <div className="cantaner">
        <div className="meal">
          {nameSearch.length === 0 && <p>Search Data not found</p>}
          { nameSearch.map((item) => <div key={item.id} className="meal-frist">
              <figure>
                <img src={item.strCategoryThumb} alt="img" className="img" />
              </figure>
              <p className="meal-name">Meal Name - {item.strCategory}</p>
              <button className="order-btn">Order Now</button>
            </div>)}
        </div>
      </div>
    </>
  );
};
