package com.example.landingpage.service;

import com.example.landingpage.dto.LandingPageResponse;
import com.example.landingpage.model.LandingPageContent;
import com.example.landingpage.repository.LandingPageContentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LandingPageService {

    private final LandingPageContentRepository repository;

    public LandingPageService(LandingPageContentRepository repository) {
        this.repository = repository;
    }

    @Transactional(readOnly = true)
    public LandingPageResponse getLandingPage(String slug) {
        LandingPageContent content = repository.findBySlug(slug)
                .orElseThrow(() -> new IllegalArgumentException("Landing page not found for slug: " + slug));

        return new LandingPageResponse(
                content.getEyebrow(),
                content.getHeadline(),
                content.getSubheading(),
                new LandingPageResponse.CallToAction(content.getPrimaryCtaLabel(), content.getPrimaryCtaUrl()),
                new LandingPageResponse.CallToAction(content.getSecondaryCtaLabel(), content.getSecondaryCtaUrl()),
                new LandingPageResponse.Stat(content.getStatOneValue(), content.getStatOneLabel()),
                new LandingPageResponse.Stat(content.getStatTwoValue(), content.getStatTwoLabel()),
                new LandingPageResponse.Stat(content.getStatThreeValue(), content.getStatThreeLabel())
        );
    }
}
