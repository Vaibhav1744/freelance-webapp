package com.app.freelance.submission.repository;

import com.app.freelance.submission.model.Submission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {

    // count submissions for version control
    long countByJobId(Long jobId);

    // find submissions for a job
    List<Submission> findByJobId(Long jobId);

    // pagination for submissions
    Page<Submission> findByJobId(Long jobId, Pageable pageable);

    // get submissions by user email
    List<Submission> findBySubmittedByEmail(String email);
    long countByJobIdAndSubmittedByEmail(Long jobId, String email);
}