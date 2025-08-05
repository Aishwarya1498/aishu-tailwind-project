import React from 'react';
import Header from './Header';
import Footer from './Footer';
import MainContent from './MainContent';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-sky-100 to-pink-100 p-6">
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

export default App;
