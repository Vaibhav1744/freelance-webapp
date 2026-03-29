package com.app.freelance.submission.controller;

import com.app.freelance.submission.repository.SubmissionRepository;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/submission-files")
public class FileController {

    private final SubmissionRepository repository;

    public FileController(SubmissionRepository repository) {
        this.repository = repository;
    }

    @GetMapping("/{submissionId}")
    public String getFileUrl(@PathVariable Long submissionId){

        return repository.findById(submissionId)
                .orElseThrow()
                .getFileUrl();
    }
}