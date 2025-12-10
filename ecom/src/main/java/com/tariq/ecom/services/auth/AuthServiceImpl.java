package com.tariq.ecom.services.auth;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.tariq.ecom.dto.UserDTO;
import com.tariq.ecom.repository.UserRepository;
import com.tariq.ecom.dto.SignupRequest;
import com.tariq.ecom.entity.User;
import com.tariq.ecom.enums.UserRole;

import java.util.Optional;
import jakarta.annotation.PostConstruct;

@Service
public class AuthServiceImpl implements AuthService {
    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BCryptPasswordEncoder bCryptPasswordEncoder;

    public UserDTO createUser(SignupRequest signupRequest) {
        User user = new User();

        user.setName(signupRequest.getName());
        user.setEmail(signupRequest.getEmail());
        user.setPassword(bCryptPasswordEncoder.encode(signupRequest.getPassword()));
        user.setRole(UserRole.CUSTOMER);
        
        User savedUser = userRepository.save(user);

        UserDTO userDTO = new UserDTO();
        userDTO.setId(savedUser.getId());

        return userDTO;
    }

    public Boolean hasUserWithEmail(String email) {
        Optional<User> user = userRepository.findFirstByEmail(email);
        return user.isPresent();
    }   

    @PostConstruct  
    public void createAdminUser() {
        User admin = userRepository.findByRole(UserRole.ADMIN);

        if (admin == null) {
            User user = new User();
            user.setName("admin");
            user.setEmail("admin@test.com");
            user.setPassword(bCryptPasswordEncoder.encode("admin"));
            user.setRole(UserRole.ADMIN);
            userRepository.save(user);
        }
    }
}
