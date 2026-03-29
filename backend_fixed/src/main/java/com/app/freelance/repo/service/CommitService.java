package com.app.freelance.repo.service;

import com.app.freelance.repo.model.Commit;
import com.app.freelance.repo.model.CodeRepository;
import com.app.freelance.repo.repository.CommitRepository;
import com.app.freelance.repo.repository.CodeRepositoryRepo;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class CommitService {

    private final CommitRepository repo;
    private final CodeRepositoryRepo repositoryRepo;
    private final CloudStorageService storageService;

    public CommitService(CommitRepository repo,
                         CodeRepositoryRepo repositoryRepo,
                         CloudStorageService storageService) {
        this.repo = repo;
        this.repositoryRepo = repositoryRepo;
        this.storageService = storageService;
    }

    // =========================
    // CREATE COMMIT (FIXED)
    // =========================
    public Commit commit(Long repoId, String message, String snapshot, Long taskId) {

        CodeRepository r = repositoryRepo.findById(repoId).orElseThrow();

        String commitId = UUID.randomUUID().toString();

        // 🔥 IMPORTANT: repo-based storage
        String key = "repos/" + repoId + "/commits/" + commitId + ".json";

        storageService.upload(key, snapshot);

        Commit c = new Commit();
        c.setRepository(r);
        c.setMessage(message);
        c.setSnapshot(key);
        c.setCreatedAt(LocalDateTime.now());
        c.setTaskId(taskId);

        return repo.save(c);
    }

    public List<Commit> history(Long repoId) {
        return repo.findByRepositoryIdOrderByCreatedAtDesc(repoId);
    }

    public List<Commit> getByTask(Long taskId) {
        return repo.findByTaskIdOrderByCreatedAtDesc(taskId);
    }
}