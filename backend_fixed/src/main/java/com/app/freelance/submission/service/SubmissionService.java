package com.app.freelance.submission.service;

import com.app.freelance.job.dto.JobResponse;
import com.app.freelance.job.model.Job;
import com.app.freelance.job.repository.JobRepository;
import com.app.freelance.service.CloudinaryService;
import com.app.freelance.submission.dto.SubmissionResponse;
import com.app.freelance.submission.model.Submission;
import com.app.freelance.submission.repository.SubmissionRepository;
import com.app.freelance.user.model.User;
import com.app.freelance.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class SubmissionService {

    private final SubmissionRepository submissionRepository;
    private final JobRepository jobRepository;
    private final UserRepository userRepository;

    private final CloudinaryService cloudinaryService;

    public SubmissionService(
            SubmissionRepository submissionRepository,
            JobRepository jobRepository,
            UserRepository userRepository,
            CloudinaryService cloudinaryService
    ) {
        this.submissionRepository = submissionRepository;
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.cloudinaryService = cloudinaryService;
    }

    // ==========================================
    // SUBMIT WORK (FILE UPLOAD + VERSIONING)
    // ==========================================

    public SubmissionResponse submitWork(
            Long jobId,
            MultipartFile file,
            String email
    ) throws Exception {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        int version = (int) (submissionRepository.countByJobIdAndSubmittedByEmail(jobId, email) + 1);

        String fileUrl = cloudinaryService.upload(file);

        Submission submission = new Submission();
        submission.setJob(job);
        submission.setSubmittedBy(user);
        submission.setVersion(version);
        submission.setFileUrl(fileUrl);
        submission.setSubmittedAt(LocalDateTime.now());

        submissionRepository.save(submission);

        return new SubmissionResponse(
                submission.getId(),
                submission.getVersion(),
                submission.getSubmittedBy().getEmail(),
                submission.getFileUrl(),
                submission.getSubmittedAt(),
                "Uploaded successfully"
        );
    }


    public List<SubmissionResponse> getSubmissions(Long jobId) {

        return submissionRepository.findByJobId(jobId)
                .stream()
                .map(sub -> new SubmissionResponse(
                        sub.getId(),
                        sub.getVersion(),
                        sub.getSubmittedBy().getEmail(),
                        sub.getFileUrl(),
                        sub.getSubmittedAt(),
                        "OK"
                ))
                .collect(Collectors.toList());
    }

    // ==========================================
    // GET MY APPLIED JOBS
    // ==========================================

    public List<JobResponse> getMyAppliedJobs(String email) {

        List<Submission> submissions =
                submissionRepository.findBySubmittedByEmail(email);

        return submissions.stream()
                .map(sub -> {

                    Job job = sub.getJob();

                    JobResponse response = new JobResponse();
                    response.setId(job.getId());
                    response.setTitle(job.getTitle());
                    response.setDescription(job.getDescription());
                    response.setBudget(job.getBudget());
                    response.setCategory(job.getCategory());
                    response.setStatus(job.getStatus().toString());

                    return response;
                })
                .distinct()
                .collect(Collectors.toList());
    }
}