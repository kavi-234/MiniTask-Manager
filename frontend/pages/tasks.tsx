import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { authService } from '../lib/authService';
import { taskService, Task, TaskStatus, TaskPriority, TaskFilters } from '../lib/taskService';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';

export default function Tasks() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  // Pagination & Filters
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [filters, setFilters] = useState<TaskFilters>({
    status: undefined,
    priority: undefined,
    sortBy: 'createdAt',
    sortDirection: 'DESC',
    page: 0,
    size: 10,
  });

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      router.push('/login');
      return;
    }
    loadTasks();
  }, [filters]);

  const loadTasks = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await taskService.getMyTasks(filters);
      setTasks(response.content);
      setCurrentPage(response.number);
      setTotalPages(response.totalPages);
    } catch (err: any) {
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  const handleCreateTask = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleDeleteTask = async (id: number) => {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
      await taskService.deleteTask(id);
      loadTasks();
    } catch (err: any) {
      alert('Failed to delete task');
    }
  };

  const handleMarkComplete = async (id: number) => {
    try {
      await taskService.markAsCompleted(id);
      loadTasks();
    } catch (err: any) {
      alert('Failed to mark task as completed');
    }
  };

  const handleModalClose = (refresh: boolean) => {
    setShowModal(false);
    setEditingTask(null);
    if (refresh) {
      loadTasks();
    }
  };

  const handleFilterChange = (key: keyof TaskFilters, value: any) => {
    setFilters({
      ...filters,
      [key]: value === '' ? undefined : value,
      page: 0, // Reset to first page when filters change
    });
  };

  const handlePageChange = (newPage: number) => {
    setFilters({
      ...filters,
      page: newPage,
    });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>My Tasks</h1>
        <button onClick={handleLogout} className="btn-secondary">
          Logout
        </button>
      </div>

      <div className="toolbar">
        <button onClick={handleCreateTask} className="btn-primary">
          + Create Task
        </button>

        <div className="filters">
          <select
            value={filters.status || ''}
            onChange={(e) => handleFilterChange('status', e.target.value)}
          >
            <option value="">All Status</option>
            <option value="TODO">To Do</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="DONE">Done</option>
          </select>

          <select
            value={filters.priority || ''}
            onChange={(e) => handleFilterChange('priority', e.target.value)}
          >
            <option value="">All Priority</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <select
            value={filters.sortBy || 'createdAt'}
            onChange={(e) => handleFilterChange('sortBy', e.target.value)}
          >
            <option value="createdAt">Created Date</option>
            <option value="dueDate">Due Date</option>
            <option value="priority">Priority</option>
            <option value="title">Title</option>
          </select>

          <select
            value={filters.sortDirection || 'DESC'}
            onChange={(e) => handleFilterChange('sortDirection', e.target.value)}
          >
            <option value="ASC">Ascending</option>
            <option value="DESC">Descending</option>
          </select>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <p>No tasks found. Create your first task!</p>
        </div>
      ) : (
        <>
          <div className="task-grid">
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={() => handleEditTask(task)}
                onDelete={() => handleDeleteTask(task.id)}
                onMarkComplete={() => handleMarkComplete(task.id)}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 0}
                className="btn-secondary"
              >
                Previous
              </button>
              <span>
                Page {currentPage + 1} of {totalPages}
              </span>
              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage >= totalPages - 1}
                className="btn-secondary"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {showModal && (
        <TaskModal
          task={editingTask}
          onClose={handleModalClose}
        />
      )}
    </div>
  );
}
