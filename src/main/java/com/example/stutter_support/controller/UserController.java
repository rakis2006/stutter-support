package com.example.stutter_support.controller;

import org.springframework.web.bind.annotation.*;
import org.springframework.beans.factory.annotation.Autowired;

import com.example.stutter_support.entity.User;
import com.example.stutter_support.service.UserService;

@RestController
@RequestMapping("/users")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping
    public User registerUser(@RequestBody User user) {
        return userService.registerUser(
                user.getName(),
                user.getEmail(),
                user.getPassword()
        );
    }
}
