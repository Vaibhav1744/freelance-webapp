package com.app.freelance.job.service;

import com.app.freelance.job.Enum.JobStatus;
import com.app.freelance.job.Specification.JobSpecification;
import com.app.freelance.job.dto.*;
import com.app.freelance.job.model.*;
import com.app.freelance.job.repository.*;
import com.app.freelance.submission.dto.SubmissionResponse;
import com.app.freelance.submission.model.Submission;
import com.app.freelance.submission.repository.SubmissionRepository;
import com.app.freelance.user.model.User;
import com.app.freelance.user.repository.UserRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final JobReportRepository reportRepository;
    private final SubmissionRepository submissionRepository;

    public JobService(JobRepository jobRepository,
                      UserRepository userRepository,
                      JobReportRepository reportRepository,
                      SubmissionRepository submissionRepository) {

        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.reportRepository = reportRepository;
        this.submissionRepository = submissionRepository;
    }

    public JobResponse createJob(CreateJobRequest request, String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow();

        Job job = new Job();
        job.setTitle(request.getTitle());
        job.setDescription(request.getDescription());
        job.setBudget(request.getBudget());
        job.setCategory(request.getCategory());
        job.setCreatedBy(user);

        jobRepository.save(job);

        return mapToResponse(job);
    }

    public JobResponse getJobById(Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        return mapToResponse(job);
    }

    public void reportJob(Long jobId, String reason, String email) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow();

        User user = userRepository.findByEmail(email)
                .orElseThrow();

        JobReport report = new JobReport();
        report.setJob(job);
        report.setReportedBy(user);
        report.setReason(reason);

        reportRepository.save(report);

        job.setStatus(JobStatus.REPORTED);
        jobRepository.save(job);
    }

    public void blockJob(Long jobId) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow();

        job.setStatus(JobStatus.BLOCKED);
        jobRepository.save(job);
    }

    private JobResponse mapToResponse(Job job) {

        JobResponse response = new JobResponse();

        response.setId(job.getId());
        response.setTitle(job.getTitle());
        response.setDescription(job.getDescription());
        response.setBudget(job.getBudget());
        response.setCategory(job.getCategory());
        response.setStatus(job.getStatus().toString());

        if (job.getCreatedBy() != null) {
            response.setCreatedBy(job.getCreatedBy().getEmail());
        } else {
            response.setCreatedBy("Unknown");
        }

        return response;
    }

    public Page<JobResponse> getJobs(
            int page,
            int size,
            String category,
            Double minBudget,
            String search
    ) {

        Specification<Job> spec = JobSpecification.isActive();

        if (category != null && !category.isBlank()) {
            spec = spec.and(JobSpecification.hasCategory(category));
        }

        if (minBudget != null) {
            spec = spec.and(JobSpecification.hasMinBudget(minBudget));
        }

        if (search != null && !search.isBlank()) {
            spec = spec.and(JobSpecification.hasKeyword(search));
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());

        Page<Job> jobs = jobRepository.findAll(spec, pageable);

        return jobs.map(this::mapToResponse);
    }

    public Page<JobResponse> getMyPostedJobs(
            String email,
            int page,
            int size
    ) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());

        Page<Job> jobs = jobRepository.findByCreatedByEmail(email, pageable);

        return jobs.map(this::mapToResponse);
    }

    public Page<JobResponse> getJobs(int page, int size) {

        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());

        Page<Job> jobs = jobRepository.findAll(pageable);

        return jobs.map(this::mapToResponse);
    }

    public Page<SubmissionResponse> getSubmissions(Long jobId, int page, int size){

        Pageable pageable = PageRequest.of(page, size);

        Page<Submission> submissions =
                submissionRepository.findByJobId(jobId, pageable);

        return submissions.map(sub -> new SubmissionResponse(
                sub.getId(),
                sub.getVersion(),
                sub.getSubmittedBy().getEmail(),
                sub.getFileUrl(),
                sub.getSubmittedAt(),
                "OK"
        ));
    }

}