package com.app.freelance.chat.controller;

import com.app.freelance.chat.dto.ChatMessage;
import com.app.freelance.chat.dto.ConversationResponse;
import com.app.freelance.chat.dto.MessageDTO;
import com.app.freelance.chat.model.Message;
import com.app.freelance.chat.service.ChatService;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final ChatService chatService;
    private final SimpMessagingTemplate messagingTemplate;

    public ChatController(ChatService chatService,
                          SimpMessagingTemplate messagingTemplate) {
        this.chatService = chatService;
        this.messagingTemplate = messagingTemplate;
    }

    // =========================
    // SEND MESSAGE (REAL-TIME)
    // =========================
    @MessageMapping("/sendMessage")
    public void sendMessage(ChatMessage chatMessage, Principal principal) {

        if (principal == null) {
            System.err.println("❌ Principal is null — WebSocket auth failed");
            throw new RuntimeException("User not authenticated");
        }

        // BUG FIX: Always use Principal for senderEmail — never trust the client payload
        String senderEmail = principal.getName();

        if (chatMessage.getReceiverEmail() == null || chatMessage.getReceiverEmail().isBlank()) {
            throw new RuntimeException("Receiver email missing");
        }

        System.out.println("📨 Message from " + senderEmail
                + " to " + chatMessage.getReceiverEmail()
                + " | job=" + chatMessage.getJobId());

        Message savedMessage = chatService.saveMessage(
                senderEmail,
                chatMessage.getReceiverEmail(),
                chatMessage.getJobId(),
                chatMessage.getContent()
        );

        // Convert to DTO so frontend gets flat senderEmail/receiverEmail strings
        MessageDTO dto = MessageDTO.from(savedMessage);

        // Deliver to receiver
        messagingTemplate.convertAndSendToUser(
                chatMessage.getReceiverEmail(),
                "/queue/messages",
                dto
        );

        // Echo back to sender (so their optimistic message gets replaced)
        messagingTemplate.convertAndSendToUser(
                senderEmail,
                "/queue/messages",
                dto
        );
    }

    // =========================
    // GET CHAT HISTORY
    // =========================
    @GetMapping("/job/{jobId}")
    public List<MessageDTO> getChat(@PathVariable Long jobId) {
        return chatService.getChat(jobId)
                .stream()
                .map(MessageDTO::from)
                .collect(Collectors.toList());
    }

    // =========================
    // GET CONVERSATIONS
    // =========================
    @GetMapping("/conversations")
    public List<ConversationResponse> getConversations(Principal principal) {
        if (principal == null) {
            throw new RuntimeException("User not authenticated");
        }
        return chatService.getConversations(principal.getName());
    }
}
