package com.app.freelance.job.controller;

import com.app.freelance.job.dto.CreateJobRequest;
import com.app.freelance.job.dto.JobResponse;
import com.app.freelance.job.service.JobService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    // ================================
    // CREATE JOB
    // ================================
    @PostMapping
    public JobResponse createJob(
            @RequestBody CreateJobRequest request,
            Principal principal
    ) {

        return jobService.createJob(
                request,
                principal.getName()
        );
    }

    // ================================
    // GET ALL JOBS (WITH FILTERS)
    // ================================
    @GetMapping
    public Page<JobResponse> getJobs(

            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,

            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double minBudget,
            @RequestParam(required = false) String search
    ) {

        return jobService.getJobs(
                page,
                size,
                category,
                minBudget,
                search
        );
    }

    // ================================
    // GET MY POSTED JOBS
    // ================================
    @GetMapping("/my-jobs")
    public Page<JobResponse> getMyJobs(

            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            Principal principal
    ) {

        return jobService.getMyPostedJobs(
                principal.getName(),
                page,
                size
        );
    }

    // ================================
    // REPORT JOB
    // ================================
    @PostMapping("/{jobId}/report")
    public String reportJob(
            @PathVariable Long jobId,
            @RequestParam String reason,
            Principal principal
    ) {

        jobService.reportJob(
                jobId,
                reason,
                principal.getName()
        );

        return "Job reported successfully";
    }

    @GetMapping("/{jobId}")
    public JobResponse getJobById(@PathVariable Long jobId) {

        return jobService.getJobById(jobId);
    }

}