package com.vasavi.cafe.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class ListingDTO {
    private Long id;
    private String title;
    private String description;
    private BigDecimal price;
    private BigDecimal monthlyRevenue;
    private BigDecimal monthlyProfit;
    private Integer areaSqft;
    private Integer seatingCapacity;
    private Boolean isFranchise;
    private Boolean isNegotiable;
    private Boolean isVerified;
    private Boolean isPremium;
    private String status;
    private com.vasavi.cafe.entity.City city;
    private com.vasavi.cafe.entity.Category category;
    private String primaryImageUrl;
}
