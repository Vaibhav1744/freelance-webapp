package com.app.freelance.repo.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Commit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;

    @Column(columnDefinition = "TEXT")
    private String snapshot; // FULL CODE SNAPSHOT (JSON)

    private LocalDateTime createdAt;

    private Long taskId; // 🔥 NEW: link to task

    @ManyToOne
    private CodeRepository repository;
}