package com.app.freelance.job.repository;

import com.app.freelance.job.model.Job;
import com.app.freelance.submission.model.Submission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface JobRepository extends JpaRepository<Job, Long>, JpaSpecificationExecutor<Job> {

    // without pagination
    List<Job> findByCreatedByEmail(String email);

    // with pagination
    Page<Job> findByCreatedByEmail(String email, Pageable pageable);


}