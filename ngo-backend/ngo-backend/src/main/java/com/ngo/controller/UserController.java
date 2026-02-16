package com.ngo.controller;

import com.ngo.entity.User;
import com.ngo.repository.UserRepository;
import com.ngo.security.services.UserDetailsImpl;
import com.ngo.service.DonationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DonationService donationService;

    @GetMapping("/me")
    public Object getCurrentUser(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        if (userDetails == null) return Map.of("error", "Unauthenticated");
        Optional<User> userOpt = userRepository.findById(userDetails.getId());
        if (userOpt.isEmpty()) return Map.of("error", "User not found");

        User u = userOpt.get();
        return Map.of(
                "id", u.getId(),
                "username", u.getUsername(),
                "email", u.getEmail()
        );
    }

    
    @GetMapping("/donationHistory")
    public Object donationHistory(@AuthenticationPrincipal UserDetailsImpl userDetails) {
        if (userDetails == null)
            return Map.of("error", "Unauthenticated");

        return donationService.findByUserId(userDetails.getId());
    }
}
