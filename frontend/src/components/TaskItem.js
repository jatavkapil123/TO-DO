import React from 'react';
import { format, isAfter, isBefore } from 'date-fns';
import { 
  CheckCircle, 
  Circle, 
  Edit, 
  Trash2, 
  Calendar,
  AlertTriangle,
  Flag
} from 'lucide-react';

const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const isOverdue = task.due_date && !task.completed && 
    isBefore(new Date(task.due_date), new Date());
  
  const isDueSoon = task.due_date && !task.completed && 
    isAfter(new Date(task.due_date), new Date()) &&
    isBefore(new Date(task.due_date), new Date(Date.now() + 24 * 60 * 60 * 1000));

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'var(--danger)';
      case 'medium': return 'var(--warning)';
      case 'low': return 'var(--success)';
      default: return 'var(--text-muted)';
    }
  };

  const getPriorityIcon = (priority) => {
    return <Flag size={14} style={{ color: getPriorityColor(priority) }} />;
  };

  return (
    <div 
      className={`card fade-in ${task.completed ? 'opacity-60' : ''}`}
      style={{ 
        opacity: task.completed ? 0.6 : 1,
        borderLeft: task.category ? `4px solid ${task.category.color}` : undefined
      }}
    >
      <div className="card-body" style={{ padding: '1.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
          {/* Checkbox */}
          <button
            onClick={() => onToggle(task.id, !task.completed)}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              color: task.completed ? 'var(--success)' : 'var(--text-muted)',
              padding: '0.25rem'
            }}
          >
            {task.completed ? <CheckCircle size={20} /> : <Circle size={20} />}
          </button>

          {/* Task Content */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <h3 
                style={{ 
                  fontSize: '1rem', 
                  fontWeight: '600',
                  textDecoration: task.completed ? 'line-through' : 'none',
                  margin: 0,
                  wordBreak: 'break-word'
                }}
              >
                {task.title}
              </h3>
              
              {getPriorityIcon(task.priority)}
              
              {isOverdue && (
                <AlertTriangle size={14} style={{ color: 'var(--danger)' }} />
              )}
            </div>

            {task.description && (
              <p style={{ 
                color: 'var(--text-secondary)', 
                fontSize: '0.875rem',
                margin: '0 0 0.75rem 0',
                wordBreak: 'break-word'
              }}>
                {task.description}
              </p>
            )}

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              {/* Category */}
              {task.category && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: task.category.color
                    }}
                  />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    {task.category.name}
                  </span>
                </div>
              )}

              {/* Due Date */}
              {task.due_date && (
                <div 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.25rem',
                    color: isOverdue ? 'var(--danger)' : isDueSoon ? 'var(--warning)' : 'var(--text-muted)'
                  }}
                >
                  <Calendar size={12} />
                  <span style={{ fontSize: '0.75rem' }}>
                    {format(new Date(task.due_date), 'MMM dd, yyyy')}
                  </span>
                </div>
              )}

              {/* Priority */}
              <span 
                style={{ 
                  fontSize: '0.75rem',
                  color: getPriorityColor(task.priority),
                  textTransform: 'capitalize'
                }}
              >
                {task.priority} priority
              </span>
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => onEdit(task)}
              className="btn btn-secondary btn-sm"
              title="Edit task"
            >
              <Edit size={14} />
            </button>
            
            <button
              onClick={() => {
                if (window.confirm('Are you sure you want to delete this task?')) {
                  onDelete(task.id);
                }
              }}
              className="btn btn-danger btn-sm"
              title="Delete task"
            >
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;