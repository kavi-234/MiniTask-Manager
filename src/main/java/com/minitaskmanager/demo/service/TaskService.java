package com.minitaskmanager.demo.service;

import com.minitaskmanager.demo.exception.ResourceNotFoundException;
import com.minitaskmanager.demo.model.Task;
import com.minitaskmanager.demo.model.TaskPriority;
import com.minitaskmanager.demo.model.TaskStatus;
import com.minitaskmanager.demo.model.User;
import com.minitaskmanager.demo.repository.TaskRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository){
        this.taskRepository = taskRepository;
    }

    public Task createTask(Task task, User user){
        task.setUser(user);
        task.setCreatedAt(LocalDateTime.now());
        if (task.getStatus() == null) {
            task.setStatus(TaskStatus.TODO);
        }
        return taskRepository.save(task);
    }

    public Task updateTask(Long id, Task updatedTask, User user){
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));

        // Check if user owns this task
        if (!task.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("You don't have permission to update this task");
        }

        task.setTitle(updatedTask.getTitle());
        task.setDescription(updatedTask.getDescription());
        task.setStatus(updatedTask.getStatus());
        task.setPriority(updatedTask.getPriority());
        task.setDueDate(updatedTask.getDueDate());
        task.setUpdatedAt(LocalDateTime.now());

        return taskRepository.save(task);
    }

    public List<Task> getAllTasks(){
        return taskRepository.findAll();
    }

    public Page<Task> getTasksByUser(User user, TaskStatus status, TaskPriority priority, Pageable pageable){
        if (status != null && priority != null) {
            return taskRepository.findByUserAndStatusAndPriority(user, status, priority, pageable);
        } else if (status != null) {
            return taskRepository.findByUserAndStatus(user, status, pageable);
        } else if (priority != null) {
            return taskRepository.findByUserAndPriority(user, priority, pageable);
        } else {
            return taskRepository.findByUser(user, pageable);
        }
    }

    public Task markAsCompleted(Long id, User user){
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));

        // Check if user owns this task
        if (!task.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("You don't have permission to update this task");
        }

        task.setStatus(TaskStatus.DONE);
        task.setUpdatedAt(LocalDateTime.now());
        return taskRepository.save(task);
    }

    public void deleteTask(Long id, User user){
        Task task = taskRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));

        // Check if user owns this task
        if (!task.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("You don't have permission to delete this task");
        }

        taskRepository.deleteById(id);
    }
}