package com.app.freelance.code.controller;

import com.app.freelance.code.dto.CodeRequest;
import com.app.freelance.code.dto.CodeResponse;
import com.app.freelance.code.dto.CodeSubmitRequest;
import com.app.freelance.code.model.CodeSubmission;
import com.app.freelance.code.service.CodeExecutionService;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/code")
public class CodeExecutionController {

    private final CodeExecutionService codeExecutionService;

    public CodeExecutionController(CodeExecutionService codeExecutionService) {
        this.codeExecutionService = codeExecutionService;
    }

    @PostMapping("/run")
    public CodeResponse runCode(
            @RequestBody CodeRequest request,
            Principal principal
    ) throws InterruptedException {

        return codeExecutionService.runCode(request, principal.getName());
    }

    @PostMapping("/submit/{jobId}")
    public CodeSubmission submitCode(
            @PathVariable Long jobId,
            @RequestBody CodeSubmitRequest request,
            Principal principal
    ) {

        return codeExecutionService.submitCode(
                jobId,
                request,
                principal.getName()
        );
    }

    @GetMapping("/job/{jobId}/submissions")
    public List<CodeSubmission> getJobSubmissions(@PathVariable Long jobId) {

        return codeExecutionService.getSubmissionsForJob(jobId);
    }

    @PostMapping("/submission/{id}/accept")
    public CodeSubmission acceptSubmission(@PathVariable Long id){

        return codeExecutionService.acceptSubmission(id);
    }

    @PostMapping("/submission/{id}/reject")
    public CodeSubmission rejectSubmission(@PathVariable Long id){

        return codeExecutionService.rejectSubmission(id);
    }
}