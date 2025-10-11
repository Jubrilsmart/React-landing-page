import "./Hero.css";
import photo from "./assets/hero.jpg"

const Hero = () => {
    return (
    <section id="hero">
        <div>
            <div className="text-body">
                <div className="hero-text">
                    <h1>I build fast, modern websites that help brands stand out.</h1>
                    <p>From landing pages to full business sites — built with React, optimized for mobile, and ready to launch in days.</p>
                </div>
                <div className="hero-link">
                    <button href="" >Start a project</button>
                    <a href="">View my work</a>
                </div>
                <ul className="hero-ul">
                    <li>✅ Ligtening fast perfomance</li>
                    <li>✅ Easy to deploy</li>
                    <li>✅ Reusable components</li>
                    <li>✅ Responsive layout for desktop and mobile</li>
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