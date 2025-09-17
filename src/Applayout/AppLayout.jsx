import { Outlet } from "react-router-dom"
import { Footer } from "./Footer"
import { Header } from "./Header"


export const AppLayoput = ({cart}) => {
    return(
        <>
        < Header cart={cart} />
        < Outlet />
        < Footer />
        </>
    )
}