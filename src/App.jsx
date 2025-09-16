import './App.css'
import { createBrowserRouter,  RouterProvider } from "react-router-dom"
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { AppLayout } from './Component/AppLayout';
import { Contact } from './pages/Contact';
import { About } from './pages/About';
import { Cart } from './pages/Cart';


 const App = () => {
    
  const router = createBrowserRouter([

    {
      path:"/",
      element: <AppLayout />,
      children:[
            {
      path:"/home",
      element: <Home />,
    },
      {
      path:"/services",
      element: <Services />,
    },
  {
      path:"/contact",
      element: <Contact/>,
    },
    {
      path:"/about",
      element: <About />
    },
    {
      path:"/cart",
      element:<Cart />
    }
  ]}
  ])

  return <RouterProvider router={router}/>;
}

export default App;
