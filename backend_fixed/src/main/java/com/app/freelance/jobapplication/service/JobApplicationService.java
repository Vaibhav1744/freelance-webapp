package com.app.freelance.jobapplication.service;

import com.app.freelance.job.model.Job;
import com.app.freelance.job.repository.JobRepository;
import com.app.freelance.jobapplication.dto.ApplicationResponse;
import com.app.freelance.jobapplication.model.JobApplication;
import com.app.freelance.jobapplication.repository.JobApplicationRepository;
import com.app.freelance.user.model.User;
import com.app.freelance.user.repository.UserRepository;
import com.app.freelance.service.CloudinaryService;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final CloudinaryService cloudinaryService;

    public JobApplicationService(
            JobApplicationRepository jobApplicationRepository,
            JobRepository jobRepository,
            UserRepository userRepository,
            CloudinaryService cloudinaryService
    ) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.cloudinaryService = cloudinaryService;
    }

    public void applyJob(Long jobId, MultipartFile resume, String email) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        String resumeUrl = cloudinaryService.upload(resume);

        JobApplication application = new JobApplication();
        application.setJob(job);
        application.setFreelancer(user);
        application.setResumeUrl(resumeUrl);
        application.setStatus("PENDING");

        jobApplicationRepository.save(application);
    }

    public List<ApplicationResponse> getApplications(Long jobId, String email) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        if (!job.getCreatedBy().getEmail().equals(email)) {
            throw new RuntimeException("Unauthorized");
        }

        List<JobApplication> applications = jobApplicationRepository.findByJob_Id(jobId);

        return applications.stream()
                .map(app -> new ApplicationResponse(
                        app.getId(),
                        app.getFreelancer() != null ? app.getFreelancer().getEmail() : "Unknown",
                        app.getResumeUrl() != null ? app.getResumeUrl() : "",
                        app.getStatus() != null ? app.getStatus() : "UNKNOWN",
                        app.getAppliedAt()
                ))
                .collect(Collectors.toList());
    }

    public List<ApplicationResponse> getMyApplications(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<JobApplication> applications = jobApplicationRepository.findByFreelancer_Id(user.getId());

        return applications.stream()
                .filter(app -> app != null)
                .map(app -> {
                    String emailSafe = app.getFreelancer() != null ? app.getFreelancer().getEmail() : "Unknown";
                    String resumeSafe = app.getResumeUrl() != null ? app.getResumeUrl() : "";
                    String statusSafe = app.getStatus() != null ? app.getStatus() : "UNKNOWN";

                    return new ApplicationResponse(
                            app.getId(),
                            emailSafe,
                            resumeSafe,
                            statusSafe,
                            app.getAppliedAt()
                    );
                })
                .collect(Collectors.toList());
    }

    public void acceptApplication(Long id) {
        JobApplication application = jobApplicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        application.setStatus("ACCEPTED");
        jobApplicationRepository.save(application);
    }

    public void rejectApplication(Long id) {
        JobApplication application = jobApplicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        application.setStatus("REJECTED");
        jobApplicationRepository.save(application);
    }
}