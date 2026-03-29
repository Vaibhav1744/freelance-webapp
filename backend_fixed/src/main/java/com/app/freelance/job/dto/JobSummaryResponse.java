package com.app.freelance.job.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class JobSummaryResponse {

    private Long id;
    private String title;
    private Double budget;
    private String status;
}
