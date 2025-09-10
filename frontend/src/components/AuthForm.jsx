import React, { useState } from 'react';
import { gql, useMutation } from '@apollo/client';
import { saveToken, clearToken } from '../auth';

const REGISTER = gql`
  mutation Register($username: String!, $password: String!) {
    registerUser(username: $username, password: $password)
  }
`;
const LOGIN = gql`
  mutation Login($username: String!, $password: String!) {
    loginUser(username: $username, password: $password)
  }
`;

export default function AuthForm({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [register] = useMutation(REGISTER);
  const [login] = useMutation(LOGIN);

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const fn = mode === 'login' ? login : register;
      const { data } = await fn({ variables: { username, password } });
      const token = data[mode === 'login' ? 'loginUser' : 'registerUser'];
      saveToken(token);
      onAuth();
    } catch (err) {
      setError(err.message.replace('GraphQL error: ', ''));
    }
  };

  return (
    <div>
      <h2>{mode === 'login' ? 'Login' : 'Register'}</h2>
      <form onSubmit={handleSubmit}>
        <input value={username} onChange={e => setUsername(e.target.value)} placeholder="Username" required />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
      </form>
      <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
        {mode === 'login' ? 'Need an account? Register' : 'Already have an account? Login'}
      </button>
      {error && <p style={{color:'red'}}>{error}</p>}
    </div>
  );
}
