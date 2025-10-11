import './Testimonial.css'

const Testimonial = () => {
    const t = [
    {name: 'John D.', quote: 'This template saved me hours – clean and easy to use.'},
    {name: 'Sarah K.', quote: 'Perfect for launching a minimal landing page quickly.'}
  ];

    return (
        <section id="testimony">
            <h2>What people say</h2>
            <div>
                {t.map((el) => (
                <div>
                    <blockquote>
                        <p>"{el.quote}"</p>
                        <footer>— {el.name}</footer>
                    </blockquote>
                </div>
                ))}
            </div>
        </section>
    )
}

export default Testimonial;