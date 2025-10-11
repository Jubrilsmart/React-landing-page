import './Features.css';

const Features = () => {
    const items = [
    {title: 'Fast start', desc: 'We kick off quickly. you share your idea, I bring it to life.'},
    {title: 'Responsive Build', desc: 'Every section looks perfect on any device.'},
    {title: 'Easy Handoff', desc: 'Clean files, easy edits — no stress after delivery.'},
  ];
    return (
        <section id="features">
            <h1>My Process</h1>
            <p>A clear, fast, and professional workflow — from idea to live site.</p>  
            <div>       
            { items.map((el) =>
                <div className='feature-card' key="{items.title}">
                    <div className='initial'>{el.title.charAt(0)}</div>
                    <div>{el.title}</div>
                    <div>{el.desc}</div>
                </div>
            )}
            </div>
        </section>
    )
}

export default Features;