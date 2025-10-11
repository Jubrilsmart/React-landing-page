import "./Pricing.css";

const Pricing = () => {
     const plans = [
  {name: "Starter", price: 0, bullets: ["Consultation & project review", "Free landing page template"], cta: "Start Free"},
  { name: "Standard", price: 20, bullets: ["Custom landing page", "Responsive design", "Free deployment setup"], cta: "Get Started"},
  {name: "Pro", price: 50, bullets: ["Full website (up to 5 sections)", "Mobile-first, clean code", "Priority support"], cta: "Choose Pro"},
  { name: "Business", price: 100, bullets: ["Complete custom site", "Ongoing support", "Performance optimization"], cta: "Contact Me"}
];


    return (
        <section id="pricing">
            <h1>Pricing</h1>
            <p>Core features that make this template useful and fast to work with</p>         
            <div>
            { plans.map((el) =>
                <div className='plans-card'>
                    <div>{el.name}</div>
                    <div>${el.price}</div>
                    <ul>
                    { el.bullets.map((p) => (<li key={p}><span>✓ </span>{p}</li>))}
                    </ul>
                    <button>{el.cta}</button>
                </div>
            )}
            </div>
        </section>
    )
}

export default Pricing;