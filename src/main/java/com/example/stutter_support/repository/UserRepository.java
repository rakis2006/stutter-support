package com.example.stutter_support.repository;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import com.example.stutter_support.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
}