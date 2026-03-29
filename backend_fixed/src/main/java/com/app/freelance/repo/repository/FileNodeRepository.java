package com.app.freelance.repo.repository;

import com.app.freelance.repo.model.FileNode;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FileNodeRepository extends JpaRepository<FileNode, Long> {

    List<FileNode> findByRepositoryId(Long repoId);
}