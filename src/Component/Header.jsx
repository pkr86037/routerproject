import { NavLink } from "react-router-dom"
import "../App.css"

export const Header = () => {
    return(
        <>
       <header>
        <div className="cantaner">
            <div className="logo">
                <h1>「 ✦ Pradeep Rana ✦ 」</h1>
            </div>
            <div className="links">
                <ul>
                    <li><NavLink to="home" alt="link" className="nav-link" >Home</NavLink></li>
                    <li><NavLink to="about" alt="link" className="nav-link" >About</NavLink></li>
                    <li><NavLink to="services" alt="link" className="nav-link" >Services</NavLink></li>
                    <li><NavLink to="contact" alt="link"className="nav-link" >Contact</NavLink></li>
                    <li><NavLink to="cart" className="nav-links" target="__self">🛒<span>1</span></NavLink></li>
                </ul>
            </div>
        </div>
       </header>
        </>
    )
}