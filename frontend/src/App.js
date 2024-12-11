import React from 'react';
import './App.css';

function App() {
  return (
      <div className="App">
        <header className="App-header">
          <h1>Welcome to this Webpage!</h1>
          <p>This is my first React Page</p>
          <button onClick={() => alert('You clicked me!')}>Clicke me!</button>
        </header>
      </div>
  );
}

export default App;
