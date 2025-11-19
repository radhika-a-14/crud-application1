import { Link } from "react-router-dom"
import React from "react";
import { useState } from "react";
import '../App.css';

export function Navbar(){
  const [dark, setDark] = useState(false);



    return(
<nav className="navbar navbar-expand-lg bg-white border-bottom box-shadow">
  <div className="container">
    <Link className="navbar-brand"  to="/">Best Store</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link  text-dark" aria-current="page" to="/">Home</Link>
        </li>
        <li class="nav-item">
          <Link className="nav-link text-dark" to="/contact">Contact</Link>
        </li>
        
    
        
      </ul>
      <ul className="navbar-nav">
      <li class="nav-item dropdown">
          <Link className="nav-link dropdown-toggle" href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Admin
          </Link>
          <ul class="dropdown-menu">
            <li><Link className="dropdown-item" to="/products">Action</Link></li>
            <li><Link className="dropdown-item" to="/profile">Another action</Link></li>
            <li><hr className="dropdown-divider"/></li>
            <li><Link className="dropdown-item" to="/logout">Something else here</Link></li>
            

          </ul>
        

<button
  className="btn btn-outline-secondary ms-3"
  onClick={() => {
    document.body.classList.toggle("dark-mode");
    setDark(!dark);
  }}
>
  {dark ? "☀️" : "🌙"}
</button>


          

        </li>

      </ul>
    </div>
  </div>
</nav>
    )
}
 export function Footer(){
    return(
        <div className=" text-center p-4 border-top">
          Best store
        </div>
    )

 }