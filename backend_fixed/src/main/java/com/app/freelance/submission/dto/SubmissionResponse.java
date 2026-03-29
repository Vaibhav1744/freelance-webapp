package com.app.freelance.submission.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class SubmissionResponse {

    private Long id;
    private int version;
    private String fileName;
    private String fileUrl;
    private LocalDateTime submittedAt;
    private String submittedBy;
}
