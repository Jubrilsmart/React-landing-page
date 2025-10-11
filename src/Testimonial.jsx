import './Testimonial.css'

const Testimonial = () => {
    const t = [
  { quote: "He delivered exactly what I wanted — fast and professional.", name: "Aisha T."},
  { quote: "My website looks amazing on both phone and desktop. Highly recommend!", name: "David O." },
  { quote: "Very easy to work with. Explained everything and got it live quickly.", name: "Chisom E." }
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