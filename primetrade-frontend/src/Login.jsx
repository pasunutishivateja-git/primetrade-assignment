import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(''); // Clear old messages

    const endpoint = isRegistering ? '/register' : '/login';
    const url = `http://localhost:5000/api/v1/auth${endpoint}`;

    try {
      const response = await axios.post(url, { username, password });
      
      if (isRegistering) {
        setMessage('Registration successful! You can now log in.');
        setIsRegistering(false); // Switch to login view
      } else {
        // On Login: Save the token and redirect
        localStorage.setItem('token', response.data.token);
        setMessage('Login successful! Redirecting...');
        navigate('/dashboard'); // We will uncomment this when the dashboard is ready
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <h2>{isRegistering ? 'Register' : 'Login'}</h2>
      
      {message && <p style={{ color: message.includes('success') ? 'green' : 'red' }}>{message}</p>}
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" 
          placeholder="Username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          required 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {isRegistering ? 'Sign Up' : 'Log In'}
        </button>
      </form>

      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        {isRegistering ? 'Already have an account? ' : "Don't have an account? "}
        <button 
          onClick={() => { setIsRegistering(!isRegistering); setMessage(''); }} 
          style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline' }}
        >
          {isRegistering ? 'Log In' : 'Register here'}
        </button>
      </p>
    </div>
  );
};

export default Login;