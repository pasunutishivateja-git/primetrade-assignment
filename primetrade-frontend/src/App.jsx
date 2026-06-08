import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
// We will create the Dashboard next!
import Dashboard from './Dashboard'; 

function App() {
  return (
    <Router>
      <div style={{ fontFamily: 'Arial, sans-serif', margin: '0', padding: '20px', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
           <Route path="/dashboard" element={<Dashboard />} /> {/* Uncommented! */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;