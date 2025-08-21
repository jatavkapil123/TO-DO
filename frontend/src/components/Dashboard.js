import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import TaskList from './TaskList';
import TaskForm from './TaskForm';
import Header from './Header';
import Sidebar from './Sidebar';
import axios from 'axios';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    completed: null,
    priority: '',
    category: '',
    search: ''
  });
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const { user } = useAuth();

  useEffect(() => {
    fetchTasks();
    fetchCategories();
  }, []);

  const fetchTasks = async () => {
    try {
      const params = {};
      if (filters.completed !== null) params.completed = filters.completed;
      if (filters.priority) params.priority = filters.priority;
      if (filters.category) params.category_id = filters.category;

      const response = await axios.get('/tasks', { params });
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get('/categories');
      setCategories(response.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [filters.completed, filters.priority, filters.category]);

  const handleTaskCreate = async (taskData) => {
    try {
      const response = await axios.post('/tasks', taskData);
      setTasks([response.data, ...tasks]);
      setShowTaskForm(false);
    } catch (error) {
      console.error('Error creating task:', error);
    }
  };

  const handleTaskUpdate = async (taskId, taskData) => {
    try {
      const response = await axios.put(`/tasks/${taskId}`, taskData);
      setTasks(tasks.map(task => 
        task.id === taskId ? response.data : task
      ));
      setEditingTask(null);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleTaskDelete = async (taskId) => {
    try {
      await axios.delete(`/tasks/${taskId}`);
      setTasks(tasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleTaskToggle = async (taskId, completed) => {
    await handleTaskUpdate(taskId, { completed });
  };

  const filteredTasks = tasks.filter(task => {
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return task.title.toLowerCase().includes(searchLower) ||
             (task.description && task.description.toLowerCase().includes(searchLower));
    }
    return true;
  });

  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length,
    overdue: tasks.filter(t => 
      !t.completed && t.due_date && new Date(t.due_date) < new Date()
    ).length
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar 
        categories={categories}
        filters={filters}
        setFilters={setFilters}
        stats={stats}
      />
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Header 
          onAddTask={() => setShowTaskForm(true)}
          filters={filters}
          setFilters={setFilters}
        />
        
        <main style={{ flex: 1, padding: '2rem', backgroundColor: 'var(--bg-secondary)' }}>
          <div className="container">
            {showTaskForm && (
              <div style={{ marginBottom: '2rem' }}>
                <TaskForm
                  categories={categories}
                  onSubmit={handleTaskCreate}
                  onCancel={() => setShowTaskForm(false)}
                />
              </div>
            )}
            
            {editingTask && (
              <div style={{ marginBottom: '2rem' }}>
                <TaskForm
                  task={editingTask}
                  categories={categories}
                  onSubmit={(data) => handleTaskUpdate(editingTask.id, data)}
                  onCancel={() => setEditingTask(null)}
                />
              </div>
            )}
            
            <TaskList
              tasks={filteredTasks}
              loading={loading}
              onToggle={handleTaskToggle}
              onEdit={setEditingTask}
              onDelete={handleTaskDelete}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;