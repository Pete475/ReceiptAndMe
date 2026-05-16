import { useState } from 'react';
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import './App.css';

function Home() {
  return(
    <h1>home</h1>
  )
}

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <nav>
        <Link to='/'>Home</Link>
        <Link to='/receipts'>Receipts</Link>
        <Link to='/'>Contact</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/' element={<About />} />
        <Route path='/' element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
