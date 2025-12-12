import React from 'react'
import style from './Navbar.module.css'
import { Link, NavLink } from 'react-router-dom'

export default function Navbar() {
  return <>
  <nav className={`${style.bgColor} navbar navbar-expand-lg p-3`}>
  <div className="container ">
    <Link className="navbar-brand text-uppercase text-white " to={'/'}>Start Framework</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse text-white" id="navbarNav">
      <ul className="navbar-nav ms-auto py-3">
        <li className="nav-item ">
          <NavLink className="nav-link active text-uppercase text-white" aria-current="page" to={'/about'}>about</NavLink>
        </li>

        <li className="nav-item text-uppercase text-white ">
          <NavLink className="nav-link text-white" aria-current="page" to={'/portfolio'}>portfolio</NavLink>
        </li>

        <li className="nav-item ">
          <NavLink className="nav-link text-uppercase text-white" aria-current="page" to={'/contact'}>Contact</NavLink>
        </li>
    
   
      </ul>
    </div>
  </div>
</nav>


  
  
  
  </>
}
