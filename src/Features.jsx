import './Features.css';

const Features = () => {
    const items = [
    {title: 'Fast setup', desc: 'Clone, install, and run in minutes.'},
    {title: 'Responsive', desc: 'Looks great on mobile, tablet and desktop.'},
    {title: 'Easy to customize', desc: 'Well-structured components and variables.'}
  ];
    return (
        <section id="features">
            <h1>Features</h1>
            <p>Core features that make this template useful and fast to work with</p>  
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