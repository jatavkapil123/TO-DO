import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Plus, Search, Moon, Sun, LogOut, User } from 'lucide-react';

const Header = ({ onAddTask, filters, setFilters }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <header style={{
      backgroundColor: 'var(--bg-primary)',
      borderBottom: '1px solid var(--border)',
      padding: '1rem 2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '600', margin: 0 }}>
          Todo App
        </h1>
        
        <div style={{ position: 'relative', minWidth: '300px' }}>
          <Search 
            size={16} 
            style={{ 
              position: 'absolute', 
              left: '0.75rem', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)'
            }} 
          />
          <input
            type="text"
            placeholder="Search tasks..."
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            className="input"
            style={{ paddingLeft: '2.5rem' }}
          />
        </div>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <button
          onClick={onAddTask}
          className="btn btn-primary"
        >
          <Plus size={16} />
          Add Task
        </button>
        
        <button
          onClick={toggleTheme}
          className="btn btn-secondary"
        >
          {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem',
          padding: '0.5rem',
          color: 'var(--text-secondary)'
        }}>
          <User size={16} />
          <span style={{ fontSize: '0.875rem' }}>
            {user?.username || 'User'}
          </span>
        </div>
        
        <button
          onClick={logout}
          className="btn btn-secondary"
          title="Logout"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
};

export default Header;