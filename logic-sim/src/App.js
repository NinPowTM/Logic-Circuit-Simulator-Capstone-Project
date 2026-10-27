import './App.css';
import React from "react";
import Sidebar from './components/Sidebar/Sidebar';
import Navbar from './components/Navbar/Navbar';
import Workspace from './components/Workspace/Workspace';

function App() {
  return (
    <div className="App">
        <Sidebar />
        <Navbar />
        <Workspace />
      <header className="App-header">
      </header>
    </div>
  );
}


export default App;
