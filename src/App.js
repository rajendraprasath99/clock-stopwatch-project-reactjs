
import React from 'react';
import Clock from './Clock';
import Stopwatch from './Stopwatch';
import './App.css';

function App() {
  return (
    <div className="container">
      <h1>🕰️ React Clock & Stopwatch App</h1>
      <Clock />
      <Stopwatch />
    </div>
  );
}

export default App;

