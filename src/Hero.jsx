import "./Hero.css";
import photo from "./assets/hero.jpg"

const Hero = () => {
    return (
    <section id="hero">
        <div>
            <div className="text-body">
                <div className="hero-text">
                    <h1>Launch your idea faster</h1>
                    <p>A simple React landing page template to get you online in minutes. 
                        Clean, responsive and easy to customise</p>
                </div>
                <div className="hero-link">
                    <button href="" >Get Started</button>
                    <a href="">Learn more</a>
                </div>
                <ul className="hero-ul">
                    <li>✅ React + Vite ready</li>
                    <li>✅ Mobile-first responsive design</li>
                    <li>✅ Reusable components</li>
                    <li>✅ Easy to deploy</li>
                </ul>
            </div>
            <div>
                <div className="hero-image">
                    <img src={photo} alt="hero image" className="h-img" />
                </div> 
            </div>
        </div>
    </section>
    );
}

export default Hero;