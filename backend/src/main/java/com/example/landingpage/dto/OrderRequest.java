package com.example.landingpage.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record OrderRequest(
        @NotBlank(message = "الاسم الكامل مطلوب")
        @Size(min = 3, max = 120, message = "الاسم الكامل يجب أن يكون بين 3 و120 حرفاً")
        String fullName,

        @NotBlank(message = "رقم الهاتف مطلوب")
        @Pattern(
                regexp = "^[0-9+()\\-\\s]{8,20}$",
                message = "رقم الهاتف غير صالح"
        )
        String phone,

        @NotBlank(message = "المدينة مطلوبة")
        @Size(min = 2, max = 80, message = "اسم المدينة غير صالح")
        String city,

        @NotBlank(message = "يرجى اختيار العرض")
        String packageName
) {
}
