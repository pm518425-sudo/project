package com.example.landingpage.config;

import com.example.landingpage.model.LandingPageContent;
import com.example.landingpage.repository.LandingPageContentRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seedLandingPage(LandingPageContentRepository repository) {
        return args -> {
            if (repository.findBySlug("home").isPresent()) {
                return;
            }

            LandingPageContent content = new LandingPageContent();
            content.setSlug("home");
            content.setEyebrow("Spring Boot + React + PostgreSQL");
            content.setHeadline("Launch your product with a landing page that already feels production-ready.");
            content.setSubheading("This starter gives you a modern React frontend, a Java Spring Boot API, and PostgreSQL persistence so you can start customizing instead of scaffolding.");
            content.setPrimaryCtaLabel("Start Building");
            content.setPrimaryCtaUrl("#features");
            content.setSecondaryCtaLabel("View API");
            content.setSecondaryCtaUrl("http://localhost:8080/api/landing-pages/home");
            content.setStatOneValue("3x");
            content.setStatOneLabel("Faster setup for MVP teams");
            content.setStatTwoValue("24/7");
            content.setStatTwoLabel("Backend availability ready for scaling");
            content.setStatThreeValue("100%");
            content.setStatThreeLabel("Open to your own branding and content");
            repository.save(content);
        };
    }
}
