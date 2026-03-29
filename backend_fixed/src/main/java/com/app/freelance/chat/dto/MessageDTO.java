package com.app.freelance.chat.dto;

import com.app.freelance.chat.model.Message;
import java.time.LocalDateTime;

/**
 * Safe DTO for serializing Message over HTTP/WebSocket.
 * Avoids exposing full User entity (password, etc.) and gives the frontend
 * the flat senderEmail/receiverEmail fields it expects.
 */
public class MessageDTO {

    private Long id;
    private String senderEmail;
    private String receiverEmail;
    private Long jobId;
    private String jobTitle;
    private String content;
    private LocalDateTime sentAt;

    public MessageDTO() {}

    public static MessageDTO from(Message m) {
        MessageDTO dto = new MessageDTO();
        dto.id = m.getId();
        dto.senderEmail = m.getSender() != null ? m.getSender().getEmail() : null;
        dto.receiverEmail = m.getReceiver() != null ? m.getReceiver().getEmail() : null;
        dto.jobId = m.getJob() != null ? m.getJob().getId() : null;
        dto.jobTitle = m.getJob() != null ? m.getJob().getTitle() : null;
        dto.content = m.getContent();
        dto.sentAt = m.getSentAt();
        return dto;
    }

    public Long getId() { return id; }
    public String getSenderEmail() { return senderEmail; }
    public String getReceiverEmail() { return receiverEmail; }
    public Long getJobId() { return jobId; }
    public String getJobTitle() { return jobTitle; }
    public String getContent() { return content; }
    public LocalDateTime getSentAt() { return sentAt; }

    public void setId(Long id) { this.id = id; }
    public void setSenderEmail(String senderEmail) { this.senderEmail = senderEmail; }
    public void setReceiverEmail(String receiverEmail) { this.receiverEmail = receiverEmail; }
    public void setJobId(Long jobId) { this.jobId = jobId; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
    public void setContent(String content) { this.content = content; }
    public void setSentAt(LocalDateTime sentAt) { this.sentAt = sentAt; }
}
