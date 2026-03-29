package com.app.freelance.chat.repository;

import com.app.freelance.chat.model.Message;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {

    List<Message> findByJobIdOrderBySentAtAsc(Long jobId);

}