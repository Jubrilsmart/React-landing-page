import "./Pricing.css";

const Pricing = () => {
     const plans = [
    {name: 'Free', price: '$0', bullets: ['Static demo', 'Community support'], cta: 'Start free'},
    {name: 'Pro', price: '$29', bullets: ['Editable source', 'Priority support'], cta: 'Buy Pro'},
    {name: 'Business', price: '$59', bullets: ['Extended license', 'Email support'], cta: 'Buy Business'},
  ];

    return (
        <section id="pricing">
            <h1>Pricing</h1>
            <p>Core features that make this template useful and fast to work with</p>         
            <div>
            { plans.map((el) =>
                <div className='plans-card'>
                    <div>{el.name}</div>
                    <div>{el.price}</div>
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