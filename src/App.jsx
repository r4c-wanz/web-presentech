import { useState } from 'react';
import { ToastProvider } from './core/Toast.jsx';
import LoginPage from './features/auth/LoginPage.jsx';
import MainShell from './features/shell/MainShell.jsx';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  return (
    <ToastProvider>
      <div className="app">
        {loggedIn
          ? <MainShell onLogout={() => setLoggedIn(false)} />
          : <LoginPage onLogin={() => setLoggedIn(true)} />}
      </div>
    </ToastProvider>
  );
}
