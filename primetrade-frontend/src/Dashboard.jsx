import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Get the token from local storage
  const token = localStorage.getItem('token');

  // If no token exists, kick them back to login
  useEffect(() => {
    if (!token) {
      navigate('/login');
    } else {
      fetchTasks();
    }
  }, [navigate, token]);

  // READ: Fetch Tasks from Backend
  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/v1/tasks', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTasks(response.data.data);
    } catch (err) {
      setError('Failed to fetch tasks. Session might be expired.');
    }
  };

  // CREATE: Add a new task
  const handleAddTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/v1/tasks', 
        { title, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle('');
      setDescription('');
      fetchTasks(); // Refresh the list
    } catch (err) {
      setError('Failed to add task.');
    }
  };

  // DELETE: Remove a task
  const handleDeleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/v1/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchTasks(); // Refresh the list
    } catch (err) {
      setError('Failed to delete task.');
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto', background: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 8px rgba(0,0,0,0.1)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Your Tasks</h2>
        <button onClick={handleLogout} style={{ background: '#dc3545', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {/* Form to Add Task */}
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', marginTop: '20px', marginBottom: '30px' }}>
        <input 
          type="text" placeholder="Task Title" value={title} onChange={(e) => setTitle(e.target.value)} required 
          style={{ flex: 1, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <input 
          type="text" placeholder="Description (optional)" value={description} onChange={(e) => setDescription(e.target.value)} 
          style={{ flex: 2, padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '10px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Add</button>
      </form>

      {/* Task List */}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {tasks.length === 0 ? <p>No tasks found. Create one!</p> : tasks.map(task => (
          <li key={task._id} style={{ background: '#f8f9fa', padding: '15px', marginBottom: '10px', borderRadius: '4px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: '5px solid #007bff' }}>
            <div>
              <strong style={{ display: 'block', fontSize: '18px' }}>{task.title}</strong>
              <span style={{ color: '#6c757d' }}>{task.description}</span>
            </div>
            <button onClick={() => handleDeleteTask(task._id)} style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', fontSize: '16px' }}>✖</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;