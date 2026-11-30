import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import Login from './login';
import Signup from './signup';
import './App.css';

function Root() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState('login');

  if (user) {
    return <App />;
  }
  return page === 'signup'
    ? <Signup onBackToLogin={() => setPage('login')} />
    : (
      <Login
        onLogin={(authenticatedUser) => setUser(authenticatedUser)}
        onSignup={() => setPage('signup')}
      />
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);