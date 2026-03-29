package com.app.freelance.repo.controller;

import com.app.freelance.repo.model.CodeRepository;
import com.app.freelance.repo.model.FileNode;
import com.app.freelance.repo.repository.FileNodeRepository;
import com.app.freelance.repo.service.RepositoryService;

import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.security.Principal;
import java.util.List;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

@RestController
@RequestMapping("/api/repos")
@CrossOrigin(origins = "http://localhost:5173")
public class RepositoryController {

    private final RepositoryService service;
    private final FileNodeRepository fileRepo;

    public RepositoryController(RepositoryService service, FileNodeRepository fileRepo) {
        this.service = service;
        this.fileRepo = fileRepo;
    }

    // ================= CREATE REPO =================
    @PostMapping
    public CodeRepository create(@RequestParam String name, Principal p) {
        return service.create(name, p.getName());
    }

    // ================= GET USER REPOS =================
    @GetMapping
    public List<CodeRepository> my(Principal p) {
        return service.myRepos(p.getName());
    }

    // ================= DOWNLOAD REPO =================
    @GetMapping("/download/{repoId}")
    public ResponseEntity<Resource> downloadRepo(@PathVariable Long repoId) {

        try {
            List<FileNode> files = fileRepo.findByRepositoryId(repoId);

            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            ZipOutputStream zipOut = new ZipOutputStream(baos);

            for (FileNode file : files) {
                if ("FILE".equals(file.getType())) {

                    // 🔥 Folder structure support
                    String path = file.getPath() != null && file.getPath().startsWith("/")
                            ? file.getPath().substring(1)
                            : file.getPath();

                    ZipEntry entry = new ZipEntry(path);
                    zipOut.putNextEntry(entry);

                    byte[] data = file.getContentUrl() != null
                            ? file.getContentUrl().getBytes()
                            : new byte[0];

                    zipOut.write(data, 0, data.length);
                    zipOut.closeEntry();
                }
            }

            zipOut.close();

            Resource resource = new ByteArrayResource(baos.toByteArray());

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=repo.zip")
                    .header(HttpHeaders.CONTENT_TYPE, "application/zip")
                    .body(resource);

        } catch (Exception e) {
            throw new RuntimeException("Failed to download repository");
        }
    }
}