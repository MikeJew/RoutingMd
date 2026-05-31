import React from 'react';
import Header from './components/Header';
import SearchHero from './components/SearchHero';
import RouteList from './components/RouteList';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <SearchHero />
        <RouteList />
      </main>
    </div>
  );
}

export default App;
