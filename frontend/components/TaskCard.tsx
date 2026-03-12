import React from 'react';
import { Task } from '../lib/taskService';

interface TaskCardProps {
  task: Task;
  onEdit: () => void;
  onDelete: () => void;
  onMarkComplete: () => void;
}

export default function TaskCard({ task, onEdit, onDelete, onMarkComplete }: TaskCardProps) {
  const formatDate = (dateString?: string) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const getPriorityClass = (priority: string) => {
    return `priority-${priority.toLowerCase()}`;
  };

  const getStatusClass = (status: string) => {
    return `status-${status.toLowerCase()}`;
  };

  return (
    <div className={`task-card ${getStatusClass(task.status)}`}>
      <div className="task-header">
        <h3>{task.title}</h3>
        <span className={`priority-badge ${getPriorityClass(task.priority)}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-meta">
        <div className="task-status">
          <span className={`status-badge ${getStatusClass(task.status)}`}>
            {task.status.replace('_', ' ')}
          </span>
        </div>
        <div className="task-due-date">
          <small>Due: {formatDate(task.dueDate)}</small>
        </div>
      </div>

      <div className="task-actions">
        {task.status !== 'DONE' && (
          <button onClick={onMarkComplete} className="btn-success-sm">
            ✓ Complete
          </button>
        )}
        <button onClick={onEdit} className="btn-secondary-sm">
          Edit
        </button>
        <button onClick={onDelete} className="btn-danger-sm">
          Delete
        </button>
      </div>
    </div>
  );
}
