package com.app.freelance.repo.controller;

import com.app.freelance.repo.model.Commit;
import com.app.freelance.repo.service.CommitService;
import com.app.freelance.repo.service.CloudStorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.ByteArrayOutputStream;
import java.util.List;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

@RestController
@RequestMapping("/api/commits")
@CrossOrigin(origins = "http://localhost:5173")
public class CommitController {

    private final CommitService service;
    private final CloudStorageService storage;

    public CommitController(CommitService service, CloudStorageService storage) {
        this.service = service;
        this.storage = storage;
    }

    // =========================
    // CREATE COMMIT
    // =========================
    @PostMapping("/{repoId}")
    public Commit commit(
            @PathVariable Long repoId,
            @RequestParam String message,
            @RequestParam String snapshot,
            @RequestParam Long taskId
    ) {
        return service.commit(repoId, message, snapshot, taskId);
    }

    // =========================
    // GET COMMITS
    // =========================
    @GetMapping("/{repoId}")
    public List<Commit> history(@PathVariable Long repoId) {
        return service.history(repoId);
    }

    // =========================
    // DOWNLOAD REPO ZIP (🔥 NEW)
    // =========================
    @GetMapping("/download/{repoId}")
    public ResponseEntity<byte[]> downloadRepo(@PathVariable Long repoId) {

        try {
            String prefix = "repos/" + repoId + "/";

            List<String> keys = storage.listFiles(prefix);

            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            ZipOutputStream zipOut = new ZipOutputStream(baos);

            for (String key : keys) {

                // ✅ CORRECT TYPE
                byte[] data = storage.download(key);

                ZipEntry entry = new ZipEntry(key.replace(prefix, ""));
                zipOut.putNextEntry(entry);
                zipOut.write(data);
                zipOut.closeEntry();
            }

            zipOut.close();

            return ResponseEntity.ok()
                    .header("Content-Disposition", "attachment; filename=repo-" + repoId + ".zip")
                    .body(baos.toByteArray());

        } catch (Exception e) {
            throw new RuntimeException("Download failed", e);
        }
    }
}