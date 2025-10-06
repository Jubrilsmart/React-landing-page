// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App;

import logo from '/vite.svg';
import './App.css';


const Navbar = () => {
  return (
    <header>
      <nav>
        <div className='logo'>Logo
          <img src="" />
        </div>
        <div className='content'>
          <a href='#'>Home</a>
          <a href='#'>Product</a>
          <a href='#'>Pricing</a>
          <a href='#'>About</a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar;