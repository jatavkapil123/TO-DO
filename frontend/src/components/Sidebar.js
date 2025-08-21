import React from 'react';
import { 
  CheckCircle, 
  Circle, 
  Clock, 
  AlertTriangle,
  Filter,
  BarChart3
} from 'lucide-react';

const Sidebar = ({ categories, filters, setFilters, stats }) => {
  const priorityColors = {
    high: 'var(--danger)',
    medium: 'var(--warning)',
    low: 'var(--success)'
  };

  return (
    <aside style={{
      width: '280px',
      backgroundColor: 'var(--bg-primary)',
      borderRight: '1px solid var(--border)',
      padding: '2rem 1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '2rem'
    }}>
      {/* Stats */}
      <div>
        <h3 style={{ 
          fontSize: '0.875rem', 
          fontWeight: '600', 
          marginBottom: '1rem',
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          <BarChart3 size={14} style={{ marginRight: '0.5rem' }} />
          Overview
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <div className="card" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Total</span>
              <span style={{ fontSize: '1.25rem', fontWeight: '600' }}>{stats.total}</span>
            </div>
          </div>
          
          <div className="card" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Completed</span>
              <span style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--success)' }}>
                {stats.completed}
              </span>
            </div>
          </div>
          
          <div className="card" style={{ padding: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Pending</span>
              <span style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--warning)' }}>
                {stats.pending}
              </span>
            </div>
          </div>
          
          {stats.overdue > 0 && (
            <div className="card" style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Overdue</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--danger)' }}>
                  {stats.overdue}
                </span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Filters */}
      <div>
        <h3 style={{ 
          fontSize: '0.875rem', 
          fontWeight: '600', 
          marginBottom: '1rem',
          color: 'var(--text-secondary)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          <Filter size={14} style={{ marginRight: '0.5rem' }} />
          Filters
        </h3>
        
        {/* Status Filter */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
            Status
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <button
              onClick={() => setFilters({ ...filters, completed: null })}
              className={`btn ${filters.completed === null ? 'btn-primary' : 'btn-secondary'}`}
              style={{ 
                justifyContent: 'flex-start', 
                fontSize: '0.875rem',
                padding: '0.5rem 0.75rem'
              }}
            >
              <Circle size={14} />
              All Tasks
            </button>
            <button
              onClick={() => setFilters({ ...filters, completed: false })}
              className={`btn ${filters.completed === false ? 'btn-primary' : 'btn-secondary'}`}
              style={{ 
                justifyContent: 'flex-start', 
                fontSize: '0.875rem',
                padding: '0.5rem 0.75rem'
              }}
            >
              <Clock size={14} />
              Pending
            </button>
            <button
              onClick={() => setFilters({ ...filters, completed: true })}
              className={`btn ${filters.completed === true ? 'btn-primary' : 'btn-secondary'}`}
              style={{ 
                justifyContent: 'flex-start', 
                fontSize: '0.875rem',
                padding: '0.5rem 0.75rem'
              }}
            >
              <CheckCircle size={14} />
              Completed
            </button>
          </div>
        </div>

        {/* Priority Filter */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h4 style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
            Priority
          </h4>
          <select
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
            className="input select"
            style={{ fontSize: '0.875rem' }}
          >
            <option value="">All Priorities</option>
            <option value="high">High Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="low">Low Priority</option>
          </select>
        </div>

        {/* Category Filter */}
        <div>
          <h4 style={{ fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.5rem' }}>
            Category
          </h4>
          <select
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            className="input select"
            style={{ fontSize: '0.875rem' }}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Categories */}
      {categories.length > 0 && (
        <div>
          <h3 style={{ 
            fontSize: '0.875rem', 
            fontWeight: '600', 
            marginBottom: '1rem',
            color: 'var(--text-secondary)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            Categories
          </h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {categories.map(category => (
              <div
                key={category.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem',
                  borderRadius: '0.375rem',
                  fontSize: '0.875rem'
                }}
              >
                <div
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    backgroundColor: category.color
                  }}
                />
                {category.name}
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;