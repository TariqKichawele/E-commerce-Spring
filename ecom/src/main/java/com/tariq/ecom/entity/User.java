package com.tariq.ecom.entity;

import jakarta.persistence.*;
import lombok.Data;
import com.tariq.ecom.enums.UserRole;

@Entity
@Data
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String email;
    private String password;
    private UserRole role;

    @Lob
    @Column(columnDefinition = "longblob")
    private byte[] img;
    
}
