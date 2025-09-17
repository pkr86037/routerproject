import { NavLink, useRouteError } from "react-router-dom";
import logo from "../assets/logo.jpg"
import "../App.css"

export const Error = () => {
  const error =  useRouteError();
  

  if(error.status === 404){
    return(
        <section>
            <div className="error-page" style={{textAlign:"center"}}>
                <img src={logo} alt="site Error" height="600px"/>
                            <NavLink to="/" className="errorpage">🔙 To Home</NavLink>
            </div>

        </section>
    )
  }
  
    return(
        <h1>Error 404</h1>
    )
}