import React from 'react';
import BooksList from './components/BooksList';
import './App.css';

function App() {
  return (
    <div className="App" style={{ padding: '20px', minHeight: '100vh' }}>
      <header style={{ textAlign: 'center', color: 'white', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3rem' }}> Library Management</h1>
      </header>
      <BooksList />
    </div>
  );
}

export default App;