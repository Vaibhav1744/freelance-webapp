package com.app.freelance.submission.dto;

import lombok.Data;

@Data
public class SubmitWorkRequest {

    private Long jobId;
    private String filePath; // for now (later real file upload)
}
