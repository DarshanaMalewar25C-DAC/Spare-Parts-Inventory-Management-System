package com.cdac.sparepart.dto.auth;

import com.cdac.sparepart.entity.Role;
import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class RegisterRequest {

    @NotBlank
    private String username;

    @NotBlank
    @Size(min = 6)
    private String password;

    @NotBlank
    private String fullName;

    @Email
    private String email;

    @NotBlank
    private String mobile;

    @NotNull
    private Role role;
}
