import React, { useState } from 'react';
import { api } from '../service/api';
import { useApp } from '../context/AppContext';

export const AuthForm = () => {
  const { login, register, user, logout } = useApp();
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  if (user) {
    return (
      <div className="auth-card">
        <p>Welcome back, <strong>{user.username}</strong> ({user.role})</p>
        <button onClick={logout} className="btn-secondary">Log Out</button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) {
        await register(username, password, email);
        alert('Registration successful! Please login.');
        setIsRegister(false);
      } else {
        await login(username, password);
      }
      setUsername('');
      setPassword('');
      setEmail('');
    } catch (err) {
      setError(err.response?.data?.message || 'An authentication error occurred');
    }
  };

  return (
    <div className="auth-card">
      <h3>{isRegister ? 'Create an Account' : 'Sign In'}</h3>
      {error && <div className="error-banner">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Username" 
          value={username} 
          onChange={e => setUsername(e.target.value)} 
          required 
        />
        {isRegister && (
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
          />
        )}
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required 
        />
        <button type="submit" className="btn-primary">
          {isRegister ? 'Register' : 'Login'}
        </button>
      </form>
      
      <p className="toggle-text" onClick={() => setIsRegister(!isRegister)}>
        {isRegister ? 'Already have an account? Sign In' : 'Need an account? Create one'}
      </p>
    </div>
  );
};