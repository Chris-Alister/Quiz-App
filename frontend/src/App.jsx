import React, { useState } from 'react';
import { ApolloProvider } from '@apollo/client';
import { client } from './api';
import AuthForm from './components/AuthForm';
import Quiz from './components/Quiz';
import Attempts from './components/Attempts';
import AdminPanel from './components/AdminPanel';
import { getToken, clearToken } from './auth';

function App() {
  const [authed, setAuthed] = useState(!!getToken());
  const [view, setView] = useState('quiz');
  const logout = () => { clearToken(); setAuthed(false); };

  if (!authed) return <ApolloProvider client={client}><AuthForm onAuth={()=>setAuthed(true)} /></ApolloProvider>;

  return (
    <ApolloProvider client={client}>
      <nav style={{marginBottom:20}}>
        <button onClick={()=>setView('quiz')}>Quiz</button>
        <button onClick={()=>setView('attempts')}>My Attempts</button>
        <button onClick={()=>setView('admin')}>Admin</button>
        <button onClick={logout}>Logout</button>
      </nav>
      {view === 'quiz' && <Quiz />}
      {view === 'attempts' && <Attempts />}
      {view === 'admin' && <AdminPanel />}
    </ApolloProvider>
  );
}

export default App;
