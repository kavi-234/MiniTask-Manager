package com.minitaskmanager.demo.repository;

import com.minitaskmanager.demo.model.Task;
import com.minitaskmanager.demo.model.TaskPriority;
import com.minitaskmanager.demo.model.TaskStatus;
import com.minitaskmanager.demo.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByUser(User user);
    Page<Task> findByUser(User user, Pageable pageable);
    Page<Task> findByUserAndStatus(User user, TaskStatus status, Pageable pageable);
    Page<Task> findByUserAndPriority(User user, TaskPriority priority, Pageable pageable);
    Page<Task> findByUserAndStatusAndPriority(User user, TaskStatus status, TaskPriority priority, Pageable pageable);
}