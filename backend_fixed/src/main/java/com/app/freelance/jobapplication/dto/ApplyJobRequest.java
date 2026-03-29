package com.app.freelance.jobapplication.dto;

public class ApplyJobRequest {

    private String coverLetter;
    private Double expectedBudget;

    public String getCoverLetter() {
        return coverLetter;
    }

    public void setCoverLetter(String coverLetter) {
        this.coverLetter = coverLetter;
    }

    public Double getExpectedBudget() {
        return expectedBudget;
    }

    public void setExpectedBudget(Double expectedBudget) {
        this.expectedBudget = expectedBudget;
    }
}