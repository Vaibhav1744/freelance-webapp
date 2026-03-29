package com.app.freelance.code.service;

import com.app.freelance.code.dto.CodeRequest;
import com.app.freelance.code.dto.CodeResponse;
import com.app.freelance.code.dto.CodeSubmitRequest;
import com.app.freelance.code.model.CodeSubmission;
import com.app.freelance.code.repository.CodeSubmissionRepository;
import com.app.freelance.job.model.Job;
import com.app.freelance.job.repository.JobRepository;
import com.app.freelance.user.model.User;
import com.app.freelance.user.repository.UserRepository;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class CodeExecutionService {

    private static final String SUBMIT_URL =
            "https://ce.judge0.com/submissions?base64_encoded=false";

    private static final String RESULT_URL =
            "https://ce.judge0.com/submissions/";

    private final RestTemplate restTemplate = new RestTemplate();

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final CodeSubmissionRepository codeSubmissionRepository;

    private final Map<String, Long> lastExecution = new HashMap<>();

    public CodeExecutionService(
            JobRepository jobRepository,
            UserRepository userRepository,
            CodeSubmissionRepository codeSubmissionRepository
    ) {
        this.jobRepository = jobRepository;
        this.userRepository = userRepository;
        this.codeSubmissionRepository = codeSubmissionRepository;
    }

    // ==========================================
    // RUN CODE WITH RATE LIMIT
    // ==========================================

    public CodeResponse runCode(CodeRequest request, String user) throws InterruptedException {

        long now = System.currentTimeMillis();

        if (lastExecution.containsKey(user)) {

            long last = lastExecution.get(user);

            if (now - last < 5000) {
                throw new RuntimeException("Please wait before running code again");
            }
        }

        lastExecution.put(user, now);

        return executeCode(request);
    }

    // ==========================================
    // JUDGE0 EXECUTION
    // ==========================================

    private CodeResponse executeCode(CodeRequest request) throws InterruptedException {

        Map<String, Object> body = new HashMap<>();

        body.put("source_code", request.getSourceCode());
        body.put("language_id", getLanguageId(request.getLanguage()));
        body.put("stdin", request.getInput());

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, Object>> entity =
                new HttpEntity<>(body, headers);

        Map submitResponse = restTemplate.postForObject(
                SUBMIT_URL,
                entity,
                Map.class
        );

        String token = submitResponse.get("token").toString();

        Thread.sleep(2000);

        Map result = restTemplate.getForObject(
                RESULT_URL + token + "?base64_encoded=false",
                Map.class
        );

        String output = "";
        String error = "";

        if (result.get("stdout") != null)
            output = result.get("stdout").toString();

        if (result.get("stderr") != null)
            error = result.get("stderr").toString();

        if (result.get("compile_output") != null)
            error = result.get("compile_output").toString();

        return new CodeResponse(output, error);
    }

    // ==========================================
    // SUBMIT CODE FOR JOB
    // ==========================================

    public CodeSubmission submitCode(Long jobId, CodeSubmitRequest request, String email) {

        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new RuntimeException("Job not found"));

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        CodeSubmission submission = new CodeSubmission();

        submission.setJob(job);
        submission.setSubmittedBy(user);
        submission.setCode(request.getCode());
        submission.setLanguage(request.getLanguage());
        submission.setStatus("PENDING");
        submission.setSubmittedAt(LocalDateTime.now());

        return codeSubmissionRepository.save(submission);
    }

    // ==========================================
    // GET SUBMISSIONS FOR JOB
    // ==========================================

    public List<CodeSubmission> getSubmissionsForJob(Long jobId) {

        return codeSubmissionRepository.findByJobId(jobId);
    }

    // ==========================================
    // ACCEPT SUBMISSION
    // ==========================================

    public CodeSubmission acceptSubmission(Long id) {

        CodeSubmission submission = codeSubmissionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        submission.setStatus("ACCEPTED");

        return codeSubmissionRepository.save(submission);
    }

    // ==========================================
    // REJECT SUBMISSION
    // ==========================================

    public CodeSubmission rejectSubmission(Long id) {

        CodeSubmission submission = codeSubmissionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        submission.setStatus("REJECTED");

        return codeSubmissionRepository.save(submission);
    }

    // ==========================================
    // LANGUAGE MAP
    // ==========================================

    private int getLanguageId(String language) {

        switch (language.toLowerCase()) {

            case "javascript":
                return 63;

            case "python":
                return 71;

            case "java":
                return 62;

            case "cpp":
                return 54;

            case "c":
                return 50;

            case "csharp":
                return 51;

            case "go":
                return 60;

            case "rust":
                return 73;

            case "kotlin":
                return 78;

            case "swift":
                return 83;

            default:
                return 71;
        }
    }
}