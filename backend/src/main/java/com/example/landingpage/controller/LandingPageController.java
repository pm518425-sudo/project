package com.example.landingpage.controller;

import com.example.landingpage.dto.LandingPageResponse;
import com.example.landingpage.service.LandingPageService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/landing-pages")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class LandingPageController {

    private final LandingPageService landingPageService;

    public LandingPageController(LandingPageService landingPageService) {
        this.landingPageService = landingPageService;
    }

    @GetMapping("/{slug}")
    public LandingPageResponse getLandingPage(@PathVariable String slug) {
        return landingPageService.getLandingPage(slug);
    }
}
