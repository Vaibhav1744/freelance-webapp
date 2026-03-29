package com.app.freelance.auth.dto;

import com.app.freelance.user.model.Role;
import lombok.Data;

@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private Role role;
}
