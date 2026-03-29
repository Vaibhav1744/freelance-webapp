package com.app.freelance.repo.service;

import com.app.freelance.repo.model.CodeRepository;
import com.app.freelance.repo.repository.CodeRepositoryRepo;
import com.app.freelance.user.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RepositoryService {

    private final CodeRepositoryRepo repo;
    private final UserRepository userRepo;

    public RepositoryService(CodeRepositoryRepo repo, UserRepository userRepo) {
        this.repo = repo;
        this.userRepo = userRepo;
    }

    public CodeRepository create(String name, String email) {

        CodeRepository r = new CodeRepository();
        r.setName(name);
        r.setPublic(true);
        r.setOwner(userRepo.findByEmail(email).orElseThrow());

        return repo.save(r);
    }

    public List<CodeRepository> myRepos(String email) {
        return repo.findByOwnerEmail(email);
    }
}