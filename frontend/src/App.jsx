import React from 'react';
import FacilityCatalogue from './components/FacilityCatalogue';

function App() {
  return (
    <div className="app-container">
      <header className="header glass-panel">
        <h1 className="gradient-text">Scholarium</h1>
        <p>Smart Campus Operations Hub</p>
      </header>
      
      <main>
        <FacilityCatalogue />
      </main>
    </div>
  );
}

export default App;
