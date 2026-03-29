package com.app.freelance.chat.service;

import com.app.freelance.chat.dto.ConversationResponse;
import com.app.freelance.chat.model.Message;
import com.app.freelance.chat.repository.MessageRepository;
import com.app.freelance.job.model.Job;
import com.app.freelance.job.repository.JobRepository;
import com.app.freelance.jobapplication.model.JobApplication;
import com.app.freelance.user.model.User;
import com.app.freelance.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import com.app.freelance.jobapplication.repository.JobApplicationRepository;
import com.app.freelance.jobapplication.model.JobApplication;
import java.util.ArrayList;

import java.util.ArrayList;
import java.util.List;

@Service
public class ChatService {

    private final MessageRepository messageRepository;
    private final UserRepository userRepository;
    private final JobRepository jobRepository;
    private final JobApplicationRepository jobApplicationRepository;

    public ChatService(MessageRepository messageRepository,
                       UserRepository userRepository,
                       JobRepository jobRepository, JobApplicationRepository jobApplicationRepository) {
        this.messageRepository = messageRepository;
        this.userRepository = userRepository;
        this.jobRepository = jobRepository;
        this.jobApplicationRepository = jobApplicationRepository;
    }

    public Message saveMessage(String senderEmail, String receiverEmail, Long jobId, String content){

        User sender = userRepository.findByEmail(senderEmail).orElseThrow();
        User receiver = userRepository.findByEmail(receiverEmail).orElseThrow();
        Job job = jobRepository.findById(jobId).orElseThrow();

        Message message = new Message(sender, receiver, job, content);

        return messageRepository.save(message);
    }

    public List<Message> getChat(Long jobId){
        return messageRepository.findByJobIdOrderBySentAtAsc(jobId);
    }

    public List<ConversationResponse> getConversations(String userEmail){

        User currentUser = userRepository.findByEmail(userEmail).orElseThrow();

        List<ConversationResponse> list = new ArrayList<>();

        // 🔥 1. Jobs I applied to
        List<JobApplication> applied = jobApplicationRepository.findByFreelancerId(currentUser.getId());

        for (JobApplication app : applied) {

            list.add(new ConversationResponse(
                    app.getJob().getId(),
                    app.getJob().getCreatedBy().getEmail(),
                    app.getJob().getTitle(),
                    "APPLIED_JOB"
            ));
        }

        // 🔥 2. Jobs I created (employer)
        List<JobApplication> myJobs = jobApplicationRepository.findByJobCreatedById(currentUser.getId());

        for (JobApplication app : myJobs) {

            list.add(new ConversationResponse(
                    app.getJob().getId(),
                    app.getFreelancer().getEmail(),
                    app.getJob().getTitle(),
                    "MY_JOB"
            ));
        }

        return list;
    }
}