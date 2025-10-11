import { Logo } from './Navbar';
import './Footer.css';

const myApp = "MyApp"

function Footer(){
  return (
    <footer id="footer">
      <div>
        <div className='child1'>
          <div><Logo /></div>
          <div id="right" >© 2025 {myApp}. All rights reserved.</div>
        </div>
        <div className='child2'>
          <a href="#" aria-label="twitter" >Twitter</a>
          <a href="#" aria-label="github" >GitHub</a>
          <a href="#contact" >Contact</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer;