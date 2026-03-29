package com.app.freelance.job.Specification;


import com.app.freelance.job.model.Job;
import com.app.freelance.job.Enum.JobStatus;
import org.springframework.data.jpa.domain.Specification;

public class JobSpecification {

    public static Specification<Job> isActive() {
        return (root, query, cb) ->
                cb.equal(root.get("status"), JobStatus.ACTIVE);
    }

    public static Specification<Job> hasCategory(String category) {
        return (root, query, cb) ->
                cb.equal(root.get("category"), category);
    }

    public static Specification<Job> hasMinBudget(Double minBudget) {
        return (root, query, cb) ->
                cb.greaterThanOrEqualTo(root.get("budget"), minBudget);
    }

    public static Specification<Job> hasKeyword(String keyword) {
        return (root, query, cb) ->
                cb.like(
                        cb.lower(root.get("title")),
                        "%" + keyword.toLowerCase() + "%"
                );
    }
}
