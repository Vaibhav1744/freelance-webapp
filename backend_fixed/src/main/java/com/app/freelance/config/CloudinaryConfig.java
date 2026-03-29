package com.app.freelance.config;

import com.cloudinary.Cloudinary;
import com.cloudinary.utils.ObjectUtils;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class CloudinaryConfig {

    @Bean
    public Cloudinary cloudinary() {

        return new Cloudinary(ObjectUtils.asMap(
                "cloud_name", "dbruqdruq",
                "api_key", "464189491375588",
                "api_secret", "wbovSlHjbwXfVnkjWL_3O3aZOQc"
        ));
    }
}