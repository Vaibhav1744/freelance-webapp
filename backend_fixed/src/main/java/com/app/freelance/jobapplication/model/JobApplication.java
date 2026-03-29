package com.app.freelance.jobapplication.model;

import com.app.freelance.job.model.Job;
import com.app.freelance.user.model.User;

import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "job_applications")
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private Job job;

    @ManyToOne
    private User freelancer;

    private String resumeUrl;

    private String status = "PENDING";

    private LocalDateTime appliedAt = LocalDateTime.now();

    public Long getId() {
        return id;
    }

    public Job getJob() {
        return job;
    }

    public User getFreelancer() {
        return freelancer;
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

    public void setJob(Job job) {
        this.job = job;
    }

    public void setFreelancer(User freelancer) {
        this.freelancer = freelancer;
    }

    public void setResumeUrl(String resumeUrl) {
        this.resumeUrl = resumeUrl;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}