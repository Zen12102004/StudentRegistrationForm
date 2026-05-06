import React, { useState } from 'react';
import AssignmentRegister from './components/AssignmentRegister';
import StatsPage from './components/StatsPage';
import './app.css';

function App() {
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="full-page-wrapper">
      <div className="content-container">
        <h1 className="main-title">Student Management System</h1>
        
        
        <button 
          onClick={() => setShowStats(!showStats)} 
          style={{ marginBottom: '20px', backgroundColor: '#6b97f0' }}
        >
          {showStats ? "Back to Registration" : "View Analytics"}
        </button>

        {showStats ? <StatsPage /> : <AssignmentRegister />}
      </div>
    </div>
  );
}

export default App;