package com.app.freelance.repo.repository;

import com.app.freelance.repo.model.CodeRepository;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CodeRepositoryRepo extends JpaRepository<CodeRepository, Long> {

    List<CodeRepository> findByOwnerEmail(String email);
}