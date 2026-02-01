package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder;

    public AuthController(UserRepository repo, BCryptPasswordEncoder encoder) {
        this.repo = repo;
        this.encoder = encoder;
    }

    @PostMapping("/register")
    public String register(@RequestBody User user) {
        if (repo.findByUsername(user.getUsername()).isPresent()) {
            return "USER_EXISTS";
        }
        user.setPassword(encoder.encode(user.getPassword()));
        repo.save(user);
        return "REGISTERED";
    }

    @PostMapping("/login")
    public boolean login(@RequestBody User user) {
        return repo.findByUsername(user.getUsername())
                .map(u -> encoder.matches(user.getPassword(), u.getPassword()))
                .orElse(false);
    }
}
