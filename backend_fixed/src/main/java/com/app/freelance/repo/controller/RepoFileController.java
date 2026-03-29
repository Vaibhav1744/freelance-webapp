package com.app.freelance.repo.controller;

import com.app.freelance.repo.model.FileNode;
import com.app.freelance.repo.service.FileService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/files")
@CrossOrigin(origins = "http://localhost:5173")
public class RepoFileController {

    private final FileService service;

    public RepoFileController(FileService service) {
        this.service = service;
    }

    // ================= CREATE =================
    @PostMapping
    public FileNode create(@RequestBody FileNode file) {
        return service.create(file);
    }

    // ================= GET TREE =================
    @GetMapping("/{repoId}")
    public List<FileNode> tree(@PathVariable Long repoId) {
        return service.getTree(repoId);
    }

    // ================= UPDATE (FIXED) =================
    @PutMapping("/{id}")
    public FileNode update(@PathVariable Long id, @RequestBody FileNode file) {
        file.setId(id);
        return service.update(file);
    }

    // ================= DELETE =================
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}