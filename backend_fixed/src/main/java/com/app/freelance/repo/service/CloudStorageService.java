package com.app.freelance.repo.service;

import org.springframework.stereotype.Service;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.core.sync.RequestBody;

import java.nio.charset.StandardCharsets;
import java.util.List;

@Service
public class CloudStorageService {

    private final S3Client s3Client;
    private final String bucketName = "freelance-app-version-control";

    public CloudStorageService(S3Client s3Client) {
        this.s3Client = s3Client;
    }

    // =========================
    // UPLOAD
    // =========================
    public void upload(String key, String content) {
        s3Client.putObject(
                b -> b.bucket(bucketName).key(key),
                RequestBody.fromString(content)
        );
    }

    // =========================
    // DOWNLOAD (BYTE ARRAY)
    // =========================
    public byte[] download(String key) {
        return s3Client.getObjectAsBytes(b -> b
                        .bucket(bucketName)
                        .key(key))
                .asByteArray();
    }

    // =========================
    // DOWNLOAD AS STRING (🔥 NEW)
    // =========================
    public String downloadAsString(String key) {
        return new String(download(key), StandardCharsets.UTF_8);
    }

    // =========================
    // DELETE
    // =========================
    public void delete(String key) {
        s3Client.deleteObject(b -> b
                .bucket(bucketName)
                .key(key));
    }

    // =========================
    // LIST FILES
    // =========================
    public List<String> listFiles(String prefix) {
        return s3Client.listObjectsV2(b -> b
                        .bucket(bucketName)
                        .prefix(prefix))
                .contents()
                .stream()
                .map(obj -> obj.key())
                .toList();
    }
}