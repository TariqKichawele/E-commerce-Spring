package com.tariq.ecom.dto;

import lombok.Data;
import com.tariq.ecom.enums.UserRole;

@Data
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private UserRole userRole;
}
