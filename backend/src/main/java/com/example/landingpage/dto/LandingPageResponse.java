package com.example.landingpage.dto;

public record LandingPageResponse(
        String eyebrow,
        String headline,
        String subheading,
        CallToAction primaryCta,
        CallToAction secondaryCta,
        Stat statOne,
        Stat statTwo,
        Stat statThree
) {
    public record CallToAction(String label, String url) {}
    public record Stat(String value, String label) {}
}
