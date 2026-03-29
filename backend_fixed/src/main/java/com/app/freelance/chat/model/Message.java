package com.app.freelance.chat.model;

import com.app.freelance.job.model.Job;
import com.app.freelance.user.model.User;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
public class Message {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User sender;

    @ManyToOne
    private User receiver;

    @ManyToOne
    private Job job;

    @Column(columnDefinition = "TEXT")
    private String content;

    private LocalDateTime sentAt = LocalDateTime.now();

    public Message(){}

    public Message(User sender, User receiver, Job job, String content) {
        this.sender = sender;
        this.receiver = receiver;
        this.job = job;
        this.content = content;
        this.sentAt = java.time.LocalDateTime.now();
    }

    public Long getId() { return id; }

    public User getSender() { return sender; }

    public User getReceiver() { return receiver; }

    public Job getJob() { return job; }

    public String getContent() { return content; }

    public LocalDateTime getSentAt() { return sentAt; }
}