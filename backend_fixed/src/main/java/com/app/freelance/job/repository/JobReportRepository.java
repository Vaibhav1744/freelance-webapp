package com.app.freelance.job.repository;

import com.app.freelance.job.dto.JobReport;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobReportRepository extends JpaRepository<JobReport, Long> {
}