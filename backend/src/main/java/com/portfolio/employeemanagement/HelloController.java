package com.portfolio.employeemanagement;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

    @RestController
    public class HelloController {

        @GetMapping("/api/health")
        public String healthCheck() {
            return "Employee Management System API is running!";
        }
    }
