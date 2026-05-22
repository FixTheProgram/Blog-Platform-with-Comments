import React from 'react';
import { AppProvider } from './context/AppContext';
import { AuthForm } from './/components/AuthForm';
import { BlogFeed } from './components/BlogFeed';

function App() {
  return (
    <AppProvider>
      <header className="main-header">
        <h1>BlogSpace Platform</h1>
      </header>
      <main className="app-layout">
        <AuthForm />
        <BlogFeed />
      </main>
    </AppProvider>
  );
}

export default App;