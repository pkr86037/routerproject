import { NavLink } from "react-router-dom";
import "../App.css"

export const Header = ({cart}) => {
    return(
        <>
        <div className="head-cantaner">
            <div className="header-logo">
                <h1>Pradeep Rana</h1>
            </div>
            <div className="nav-links">
              <ul>
              <li><NavLink to="home">Home</NavLink></li>
              <li><NavLink to="about">About</NavLink></li>
              <li><NavLink to="services">Services</NavLink></li>
              <li><NavLink to="contact">Contact</NavLink></li>
              </ul>
            </div>
            <div className="login-section">
                <h3>Log in</h3>
                <h3 className="singnup">Sing up</h3>
            </div>
            <div className="cart">
                {/* <p>Cart <sup className="cart-value">{cart.length}</sup></p> */}
                <NavLink className="cart-icon" to="/cart">🛒<sup className="cart-value">{cart.length}</sup></NavLink>
            </div>
        </div>
        </>
    );
};