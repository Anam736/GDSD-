import React from 'react';
import './App.css';
import CreateListing from './listing';
import Header from './components/header'
import Footer from './components/footer'
import "bootstrap/dist/css/bootstrap.min.css";


function App() {
  return (
    <div className="App">
      <Header />
      <CreateListing />
      <Footer />
    </div>
  );
}

export default App;
