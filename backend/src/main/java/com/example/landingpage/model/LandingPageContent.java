package com.example.landingpage.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "landing_page_content")
public class LandingPageContent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(nullable = false)
    private String eyebrow;

    @Column(nullable = false)
    private String headline;

    @Column(nullable = false, length = 1200)
    private String subheading;

    @Column(nullable = false)
    private String primaryCtaLabel;

    @Column(nullable = false)
    private String primaryCtaUrl;

    @Column(nullable = false)
    private String secondaryCtaLabel;

    @Column(nullable = false)
    private String secondaryCtaUrl;

    @Column(nullable = false)
    private String statOneValue;

    @Column(nullable = false)
    private String statOneLabel;

    @Column(nullable = false)
    private String statTwoValue;

    @Column(nullable = false)
    private String statTwoLabel;

    @Column(nullable = false)
    private String statThreeValue;

    @Column(nullable = false)
    private String statThreeLabel;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getEyebrow() {
        return eyebrow;
    }

    public void setEyebrow(String eyebrow) {
        this.eyebrow = eyebrow;
    }

    public String getHeadline() {
        return headline;
    }

    public void setHeadline(String headline) {
        this.headline = headline;
    }

    public String getSubheading() {
        return subheading;
    }

    public void setSubheading(String subheading) {
        this.subheading = subheading;
    }

    public String getPrimaryCtaLabel() {
        return primaryCtaLabel;
    }

    public void setPrimaryCtaLabel(String primaryCtaLabel) {
        this.primaryCtaLabel = primaryCtaLabel;
    }

    public String getPrimaryCtaUrl() {
        return primaryCtaUrl;
    }

    public void setPrimaryCtaUrl(String primaryCtaUrl) {
        this.primaryCtaUrl = primaryCtaUrl;
    }

    public String getSecondaryCtaLabel() {
        return secondaryCtaLabel;
    }

    public void setSecondaryCtaLabel(String secondaryCtaLabel) {
        this.secondaryCtaLabel = secondaryCtaLabel;
    }

    public String getSecondaryCtaUrl() {
        return secondaryCtaUrl;
    }

    public void setSecondaryCtaUrl(String secondaryCtaUrl) {
        this.secondaryCtaUrl = secondaryCtaUrl;
    }

    public String getStatOneValue() {
        return statOneValue;
    }

    public void setStatOneValue(String statOneValue) {
        this.statOneValue = statOneValue;
    }

    public String getStatOneLabel() {
        return statOneLabel;
    }

    public void setStatOneLabel(String statOneLabel) {
        this.statOneLabel = statOneLabel;
    }

    public String getStatTwoValue() {
        return statTwoValue;
    }

    public void setStatTwoValue(String statTwoValue) {
        this.statTwoValue = statTwoValue;
    }

    public String getStatTwoLabel() {
        return statTwoLabel;
    }

    public void setStatTwoLabel(String statTwoLabel) {
        this.statTwoLabel = statTwoLabel;
    }

    public String getStatThreeValue() {
        return statThreeValue;
    }

    public void setStatThreeValue(String statThreeValue) {
        this.statThreeValue = statThreeValue;
    }

    public String getStatThreeLabel() {
        return statThreeLabel;
    }

    public void setStatThreeLabel(String statThreeLabel) {
        this.statThreeLabel = statThreeLabel;
    }
}
