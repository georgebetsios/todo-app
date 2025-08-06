import React, { useState } from 'react';
import { registerUser, loginUser } from '../services/api';
import '../styles/Form.css';

function Register({ setToken }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      
      await registerUser({ username, email, password });

      
      const loginRes = await loginUser({ username, password });
      const token = loginRes?.data?.token;
      if (token) {
        localStorage.setItem('token', token);
        setToken(token);
      } else {
        setError('Registered but no token returned. Please login manually.');
      }

      
      setUsername('');
      setEmail('');
      setPassword('');
    } catch (err) {
      console.error(err);
      
      const msg = err?.response?.data?.error
                || err?.response?.data?.message
                || (err?.response?.data?.errors && err.response.data.errors.map(x=>x.msg).join(', '))
                || 'Registration failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <div>
        <label>Username:</label><br />
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
          minLength={3}
          disabled={loading}
        />
      </div>
      <div>
        <label>Email:</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={loading}
        />
      </div>
      <div>
        <label>Password:</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={6}
          disabled={loading}
        />
      </div>
      <button type="submit" disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
}

export default Register;
