import React from 'react';
import ResourceCatalogue from './components/ResourceCatalogue';

function App() {
  return (
    <div className="app-container">
      <header className="header glass-panel">
        <h1 className="gradient-text">Scholarium</h1>
        <p>Smart Campus Operations Hub</p>
      </header>
      
      <main>
        <ResourceCatalogue />
      </main>
    </div>
  );
}

export default App;
