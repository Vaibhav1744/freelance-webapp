package com.app.freelance.jobapplication.controller;

import com.app.freelance.jobapplication.dto.ApplicationResponse;
import com.app.freelance.jobapplication.service.JobApplicationService;

import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;

    public JobApplicationController(JobApplicationService jobApplicationService) {
        this.jobApplicationService = jobApplicationService;
    }

    // APPLY JOB
    @PostMapping("/apply/{jobId}")
    public String applyJob(
            @PathVariable Long jobId,
            @RequestParam("resume") MultipartFile resume,
            Principal principal
    ) {

        jobApplicationService.applyJob(
                jobId,
                resume,
                principal.getName()
        );

        return "Application submitted";
    }

    // GET APPLICATIONS
    @GetMapping("/job/{jobId}")
    public List<ApplicationResponse> getApplications(
            @PathVariable Long jobId,
            Principal principal
    ) {

        return jobApplicationService.getApplications(
                jobId,
                principal.getName()
        );
    }

    // ACCEPT
    @PostMapping("/{id}/accept")
    public String acceptApplication(@PathVariable Long id) {

        jobApplicationService.acceptApplication(id);

        return "Application accepted";
    }

    // REJECT
    @PostMapping("/{id}/reject")
    public String rejectApplication(@PathVariable Long id) {

        jobApplicationService.rejectApplication(id);

        return "Application rejected";
    }

    @GetMapping("/my-applications")
    public List<ApplicationResponse> getMyApplications(
            Principal principal
    ) {

        return jobApplicationService.getMyApplications(
                principal.getName()
        );
    }
}