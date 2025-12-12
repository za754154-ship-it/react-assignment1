import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './App.css'
import Home from './Components/Home/Home'
import Apout from './Components/Apout/Apout'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import Portfolio from './Components/Portfolio/Portfolio'
import Navbar from './Components/Navbar/Navbar'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Notfound from './Components/NotFound/Notfound'
 const routers =createBrowserRouter([
    {path: '/',element:<Layout/>,children:[
        {path:'/',element:<Home/>},
        {path:'/contact',element:<Contact/>},
        {path:'/about',element:<Apout/>},
        {path:'/portfolio',element:<Portfolio/>},
        {path:'/*',element:<Notfound/>}
    ]},

])
export default function App() {

return<>

<RouterProvider router={routers}></RouterProvider>
 </>
}


