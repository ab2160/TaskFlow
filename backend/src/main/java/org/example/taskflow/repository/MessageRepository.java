package org.example.taskflow.repository;

import org.example.taskflow.entity.Message;
import org.example.taskflow.entity.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findByProjectOrderBySentAtAsc(Project project);
}