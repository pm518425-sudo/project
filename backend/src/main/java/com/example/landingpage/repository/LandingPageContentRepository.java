package com.example.landingpage.repository;

import com.example.landingpage.model.LandingPageContent;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LandingPageContentRepository extends JpaRepository<LandingPageContent, Long> {
    Optional<LandingPageContent> findBySlug(String slug);
}
