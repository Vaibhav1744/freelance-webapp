package com.app.freelance.submission.controller;

import com.app.freelance.job.dto.JobResponse;
import com.app.freelance.submission.dto.*;
import com.app.freelance.submission.service.SubmissionService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/submissions")
@Tag(name = "Submissions", description = "Version-controlled submissions")
public class SubmissionController {

    private final SubmissionService submissionService;

    public SubmissionController(SubmissionService submissionService) {
        this.submissionService = submissionService;
    }

    @PostMapping(
            value = "/{jobId}",
            consumes = "multipart/form-data"
    )
    public SubmissionResponse submitWork(
            @PathVariable Long jobId,
            @RequestParam("file") MultipartFile file,
            Principal principal) throws Exception {

        return submissionService.submitWork(
                jobId,
                file,
                principal.getName()
        );
    }

    @GetMapping("/my-applied")
    public List<JobResponse> getMyAppliedJobs(
            Principal principal
    ) {
        return submissionService.getMyAppliedJobs(
                principal.getName()
        );
    }




    @GetMapping("/{jobId}")
    public List<SubmissionResponse> getSubmissions(@PathVariable Long jobId) {
        return submissionService.getSubmissions(jobId);
    }
}
