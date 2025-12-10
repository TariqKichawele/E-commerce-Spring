package com.tariq.ecom.services.auth;

import com.tariq.ecom.dto.UserDTO;
import com.tariq.ecom.dto.SignupRequest;

public interface AuthService {
    UserDTO createUser(SignupRequest signupRequest);
    Boolean hasUserWithEmail(String email);
}
