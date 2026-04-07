import React from 'react';
import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { AIAssistant } from './components/sections/AIAssistant';
import { SystemFlow } from './components/sections/SystemFlow';
import { Footer } from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen bg-black font-sans text-slate-100 selection:bg-blue-500 selection:text-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <SystemFlow />
        <AIAssistant />
      </main>
      <Footer />
    </div>
  );
}

export default App;
