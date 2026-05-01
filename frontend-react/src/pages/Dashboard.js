import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api/v1';

const Dashboard = () => {
  const { user, token, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'pending'
  });
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${API_URL}/tasks`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        setTasks(data.tasks);
      }
    } catch (err) {
      showMessage('Error loading tasks', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (text, type) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newTask.title.trim()) {
      showMessage('Title is required', 'error');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(newTask)
      });
      const data = await res.json();
      if (data.success) {
        showMessage('Task created!', 'success');
        setNewTask({ title: '', description: '', priority: 'medium', status: 'pending' });
        fetchTasks();
      } else {
        showMessage(data.message || 'Failed to create task', 'error');
      }
    } catch (err) {
      showMessage('Error connecting to server', 'error');
    }
  };

  const handleUpdate = async (id, updates) => {
    try {
      const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(updates)
      });
      const data = await res.json();
      if (data.success) {
        showMessage('Task updated!', 'success');
        fetchTasks();
        setEditingId(null);
      } else {
        showMessage(data.message || 'Failed to update task', 'error');
      }
    } catch (err) {
      showMessage('Error connecting to server', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return;
    
    try {
      const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.success) {
        showMessage('Task deleted!', 'success');
        fetchTasks();
      } else {
        showMessage(data.message || 'Failed to delete task', 'error');
      }
    } catch (err) {
      showMessage('Error connecting to server', 'error');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="container">
      <div className="nav">
        <h1>Task Manager</h1>
        <div className="user-info">
          <span>Logged in as: {user?.name} ({user?.role}) </span>
          <button onClick={handleLogout} className="secondary">Logout</button>
        </div>
      </div>

      {message.text && (
        <div className={`message ${message.type}`}>{message.text}</div>
      )}

      <div className="card">
        <h3>Create New Task</h3>
        <form onSubmit={handleCreate} className="task-form">
          <div className="form-group">
            <label>Title</label>
            <input
              type="text"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status</label>
            <select
              value={newTask.status}
              onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea
              rows="3"
              value={newTask.description}
              onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            />
          </div>
          <button type="submit">Create Task</button>
        </form>
      </div>

      <div className="card">
        <h3>My Tasks</h3>
        <button onClick={fetchTasks} className="secondary">Refresh</button>
        
        {loading ? (
          <p>Loading...</p>
        ) : tasks.length === 0 ? (
          <p>No tasks yet. Create your first task above.</p>
        ) : (
          <div>
            {tasks.map((task) => (
              <div key={task._id} className="task-item">
                {editingId === task._id ? (
                  <TaskEditForm
                    task={task}
                    onSave={(updates) => handleUpdate(task._id, updates)}
                    onCancel={() => setEditingId(null)}
                  />
                ) : (
                  <>
                    <h3>{task.title}</h3>
                    <p>{task.description || 'No description'}</p>
                    <div className="task-meta">
                      Status: {task.status} | Priority: {task.priority} | Created: {new Date(task.createdAt).toLocaleDateString()}
                    </div>
                    <div className="task-actions">
                      {task.status !== 'completed' && (
                        <button
                          className="success"
                          onClick={() => handleUpdate(task._id, { status: 'completed' })}
                        >
                          Mark Complete
                        </button>
                      )}
                      <button onClick={() => setEditingId(task._id)}>Edit</button>
                      <button
                        className="danger"
                        onClick={() => handleDelete(task._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const TaskEditForm = ({ task, onSave, onCancel }) => {
  const [form, setForm] = useState({
    title: task.title,
    description: task.description || '',
    priority: task.priority,
    status: task.status
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
      className="task-form"
    >
      <div className="form-group">
        <label>Title</label>
        <input
          type="text"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
      </div>
      <div className="form-group">
        <label>Priority</label>
        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>
      <div className="form-group">
        <label>Status</label>
        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>
      <div className="form-group">
        <label>Description</label>
        <textarea
          rows="3"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
      </div>
      <button type="submit">Save</button>
      <button type="button" className="secondary" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
};

export default Dashboard;