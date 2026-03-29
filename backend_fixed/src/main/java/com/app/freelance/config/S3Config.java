package com.app.freelance.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.*;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;

@Configuration
public class S3Config {

    @Bean
    public S3Client s3Client() {

        AwsBasicCredentials creds = AwsBasicCredentials.create(
               "AWS_ACCESS_KEY_ID",
                "AWS_SECRET_ACCESS_KEY"
        );

        return S3Client.builder()
                .region(Region.of("eu-north-1"))
                .credentialsProvider(StaticCredentialsProvider.create(creds))
                .build();
    }
}