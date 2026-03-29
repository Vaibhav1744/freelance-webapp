package com.app.freelance.repo.service;

import com.app.freelance.repo.model.FileNode;
import com.app.freelance.repo.repository.FileNodeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class FileService {

    private final FileNodeRepository repo;
    private final CloudStorageService cloudStorage;

    public FileService(FileNodeRepository repo, CloudStorageService cloudStorage) {
        this.repo = repo;
        this.cloudStorage = cloudStorage;
    }

    // ================= CREATE =================
    public FileNode create(FileNode file) {

        if (file.getPath() == null || file.getPath().isEmpty()) {
            throw new RuntimeException("File path is required");
        }

        // 🔥 CLEAN PATH FOR S3
        String cleanPath = file.getPath().startsWith("/")
                ? file.getPath().substring(1)
                : file.getPath();

        // FOLDER → no upload
        if ("FOLDER".equals(file.getType())) {
            file.setContentUrl(null);
            return repo.save(file);
        }

        String content = file.getContentUrl() == null ? "" : file.getContentUrl();

        // 🔥 UPLOAD TO S3
        cloudStorage.upload(cleanPath, content);

        // store only path
        file.setContentUrl(cleanPath);

        return repo.save(file);
    }

    // ================= GET TREE =================
    public List<FileNode> getTree(Long repoId) {

        List<FileNode> files = repo.findByRepositoryId(repoId);

        files.forEach(f -> {
            if ("FILE".equals(f.getType()) && f.getContentUrl() != null) {

                try {
                    // ✅ FIXED HERE
                    String content = cloudStorage.downloadAsString(f.getContentUrl());
                    f.setContentUrl(content);

                } catch (Exception e) {
                    System.out.println("⚠️ Failed to load file from S3: " + f.getContentUrl());
                    f.setContentUrl("");
                }
            }
        });

        return files;
    }

    // ================= UPDATE =================
    public FileNode update(FileNode file) {

        if (file.getPath() == null) {
            throw new RuntimeException("Invalid file path");
        }

        String cleanPath = file.getPath().startsWith("/")
                ? file.getPath().substring(1)
                : file.getPath();

        String content = file.getContentUrl() == null ? "" : file.getContentUrl();

        // 🔥 UPDATE S3
        cloudStorage.upload(cleanPath, content);

        file.setContentUrl(cleanPath);

        return repo.save(file);
    }

    // ================= DELETE =================
    public void delete(Long id) {

        FileNode file = repo.findById(id)
                .orElseThrow(() -> new RuntimeException("File not found"));

        if (file.getContentUrl() != null) {
            cloudStorage.delete(file.getContentUrl());
        }

        repo.deleteById(id);
    }
}