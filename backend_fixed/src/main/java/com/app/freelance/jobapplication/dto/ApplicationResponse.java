package com.app.freelance.jobapplication.dto;

import java.time.LocalDateTime;

public class ApplicationResponse {

    private Long id;
    private String freelancerEmail;
    private String resumeUrl;
    private String status;
    private LocalDateTime appliedAt;

    public ApplicationResponse(
            Long id,
            String freelancerEmail,
            String resumeUrl,
            String status,
            LocalDateTime appliedAt
    ) {
        this.id = id;
        this.freelancerEmail = freelancerEmail;
        this.resumeUrl = resumeUrl;
        this.status = status;
        this.appliedAt = appliedAt;
    }

    public Long getId() {
        return id;
    }

    public String getFreelancerEmail() {
        return freelancerEmail;
    }

    public String getResumeUrl() {
        return resumeUrl;
    }

    public String getStatus() {
        return status;
    }

    public LocalDateTime getAppliedAt() {
        return appliedAt;
    }
}