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
          <a href="https://x.com/IsmailJibrin_" aria-label="twitter" >Twitter</a>
          <a href="https://github.com/Jubrilsmart/" aria-label="github" >GitHub</a>
          <a href="https://www.instagram.com/ismaillibrin_/" >Instagram</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer;