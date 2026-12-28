package org.example.taskflow.repository;

import org.example.taskflow.entity.Project;
import org.example.taskflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProjectRepository extends JpaRepository<Project, Long>{
    List<Project> findByOwner(User owner);
    List<Project> findByNameStartingWithIgnoreCase(String name);
}
