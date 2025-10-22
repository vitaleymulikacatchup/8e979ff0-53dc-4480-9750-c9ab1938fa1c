import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SupportedBy from './components/SupportedBy';

function App() {
  return (
    <div className="min-h-screen bg-ai-gradient">
      <Header />
      <Hero />
      <SupportedBy />
    </div>
  );
}

export default App;