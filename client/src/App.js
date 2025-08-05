import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';

function App() {
  const [intern, setIntern] = useState(null);

  return (
    <div>
      <h1 style={{ textAlign: 'center' }}>Intern Dashboard</h1>
      {intern ? (
        <Dashboard intern={intern} />
      ) : (
        <Login onLogin={setIntern} />
      )}
    </div>
  );
}

export default App;
