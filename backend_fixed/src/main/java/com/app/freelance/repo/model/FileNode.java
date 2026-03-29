package com.app.freelance.repo.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class FileNode {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String type; // FILE / FOLDER

    private String path; // /src/App.js

    private String contentUrl;

    @ManyToOne
    private CodeRepository repository;
}