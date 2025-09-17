import './App.css'
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import { AppLayoput } from './Applayout/AppLayout'
import { Home } from './Navlink/Home';
import { About } from './Navlink/About';
import { Contact } from './Navlink/Contact';
import { Services } from './Navlink/Services';
import { useState } from 'react';
import { Cart } from './Navlink/Cart';

function App() {
  const[cart,setCart] = useState([]);
  const router = createBrowserRouter([
    {
      path:"/",
      element: <AppLayoput cart={cart} />,
      children: [
        {
          path:"/home",
          element: <Home  cart={cart} setCart={setCart}/>
        },
          {
          path:"/about",
          element: <About />
        },
          {
          path:"/contact",
          element: <Contact />
        },
           {
          path:"/services",
          element: <Services />
        },
           {
          path:"/cart",
          element: <Cart  cart={cart}/>
        },
        
      ]
    }

  ]);
  return <RouterProvider router={router}/>;
}

export default App;
