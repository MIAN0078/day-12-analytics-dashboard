
import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import ErrorBoundary from './components/common/ErrorBoundary';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('Dashboard');

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
      />

      <main className="main-content">
        <ErrorBoundary>
          {activePage === 'Dashboard' ? <Dashboard /> : <Orders />}
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;
