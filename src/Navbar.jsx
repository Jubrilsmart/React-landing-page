import { useState } from "react";
import "./Navbar.css";

const Logo = () => {
  return (
    <div className='logo'>CodedByIJ
          <img src="" />
    </div>
  )
}

const Navbar = () => {
  return (
    <header>
      <nav>
        <Logo />
        <div className='content'>
          <a href='#features'>Work</a>
          <a href='#pricing'>Pricing</a>
          <a href='#contact'>Contact</a>
          <a href='#'>Start a project</a>
        </div>
        <MobileNav />
      </nav>
    </header>
  );
}

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile" >
      <button aria-label="menu" onClick={()=>setOpen(!open)} className="menu">
        <svg xmlns="http://www.w3.org/2000/svg" className="" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
      {open && (
        <div className='mobile-content'>
          <a href='#features'>Features</a>
          <a href='#pricing'>Pricing</a>
          <a href='#contact'>Contact</a>
          <a href='#'>Learn more</a>
        </div>
      )}
    </div>
  )
}

export {Navbar, Logo};