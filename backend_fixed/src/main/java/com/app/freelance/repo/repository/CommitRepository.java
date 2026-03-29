package com.app.freelance.repo.repository;

import com.app.freelance.repo.model.Commit;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommitRepository extends JpaRepository<Commit, Long> {

    List<Commit> findByRepositoryIdOrderByCreatedAtDesc(Long repoId);

    List<Commit> findByTaskIdOrderByCreatedAtDesc(Long taskId); // 🔥 NEW
}