package com.ngo.repository;

import com.ngo.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    // Already provided by JpaRepository:
    // findById, save, deleteById, existsById, etc.

    // ⭐ REQUIRED for Admin Dashboard users list
    List<User> findAll();

    // (Optional) If you need to update via email or username later
    boolean existsByEmail(String email);

    boolean existsByUsername(String username);
}
