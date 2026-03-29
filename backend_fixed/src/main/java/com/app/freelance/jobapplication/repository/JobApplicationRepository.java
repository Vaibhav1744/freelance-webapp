package com.app.freelance.jobapplication.repository;

import com.app.freelance.jobapplication.model.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    List<JobApplication> findByFreelancerId(Long freelancerId);

    List<JobApplication> findByJobCreatedById(Long employerId);

    List<JobApplication> findByJob_Id(Long jobId);

    List<JobApplication> findByFreelancer_Id(Long freelancerId);
}