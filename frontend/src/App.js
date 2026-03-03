import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import ARTInteligente from './pages/ARTInteligente';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/art-inteligente" element={<ARTInteligente />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;