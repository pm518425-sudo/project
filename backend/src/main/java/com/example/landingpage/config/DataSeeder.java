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
            content.setEyebrow("أداة دقيقة لإزالة شعر الوجه");
            content.setHeadline("بشرة أنعم خلال ثوانٍ، من دون ألم ولا مواعيد صالون.");
            content.setSubheading("جهاز Flawless يمنحك لمسة نهائية ناعمة في أي وقت، مع تصميم أنيق وسريع يناسب الروتين اليومي والسفر.");
            content.setPrimaryCtaLabel("اطلبي الآن");
            content.setPrimaryCtaUrl("#order");
            content.setSecondaryCtaLabel("شاهدي المزايا");
            content.setSecondaryCtaUrl("#benefits");
            content.setStatOneValue("149 د.ل");
            content.setStatOneLabel("سعر الحبة الواحدة");
            content.setStatTwoValue("2x");
            content.setStatTwoLabel("توفير أفضل عند شراء الزوج");
            content.setStatThreeValue("آمن");
            content.setStatThreeLabel("لطيف على الوجه والاستخدام اليومي");
            repository.save(content);
        };
    }
}
