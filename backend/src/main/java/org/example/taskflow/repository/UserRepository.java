package org.example.taskflow.repository;

import org.example.taskflow.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Long> {
    User findByEmail(String email);
    Optional<User> findByUsername(String username);
    List<User> findByUsernameStartingWithIgnoreCase(String username);
}
