import React from 'react';
import Navbar from './components/Navbar';
import './App.css';

function App() {
  return (
    <div>
      <Navbar />
      <div className="app-container">
        <h1>Welcome to Cruje Bakery Ops</h1>
        <p>
          Manage orders, inventory, and staff with a clean, modern interface.
        </p>
        <section>
          <h2>Today's Orders</h2>
          {/* Orders component would go here */}
        </section>
        <section>
          <h2>Inventory</h2>
          {/* Inventory component would go here */}
        </section>
        <section>
          <h2>Staff Schedule</h2>
          {/* Staff component would go here */}
        </section>
      </div>
    </div>
  );
}

export default App;