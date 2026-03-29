package com.app.freelance.chat.dto;

public class ConversationResponse {

    private Long jobId;
    private String receiverEmail;
    private String jobTitle;
    private String type; // APPLIED_JOB or MY_JOB

    public ConversationResponse(Long jobId, String receiverEmail, String jobTitle, String type) {
        this.jobId = jobId;
        this.receiverEmail = receiverEmail;
        this.jobTitle = jobTitle;
        this.type = type;
    }

    public Long getJobId() { return jobId; }
    public String getReceiverEmail() { return receiverEmail; }
    public String getJobTitle() { return jobTitle; }
    public String getType() { return type; }
}