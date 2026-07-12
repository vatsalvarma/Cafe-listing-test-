package com.vasavi.cafe.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "listings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Listing {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "seller_id", nullable = false)
    private User seller;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    private Category category;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "city_id", nullable = false)
    private City city;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false, precision = 15, scale = 2)
    private BigDecimal price;

    @Column(name = "monthly_revenue", precision = 15, scale = 2)
    private BigDecimal monthlyRevenue;

    @Column(name = "monthly_profit", precision = 15, scale = 2)
    private BigDecimal monthlyProfit;

    @Column(name = "area_sqft")
    private Integer areaSqft;

    @Column(name = "seating_capacity")
    private Integer seatingCapacity;

    @Column(name = "employees_count")
    private Integer employeesCount;

    @Column(name = "is_franchise")
    private Boolean isFranchise = false;

    @Column(name = "is_negotiable")
    private Boolean isNegotiable = true;

    @Column(name = "is_verified")
    private Boolean isVerified = false;

    @Column(name = "is_premium")
    private Boolean isPremium = false;

    @Enumerated(EnumType.STRING)
    @Column(length = 20)
    private ListingStatus status = ListingStatus.DRAFT;

    @Column(name = "primary_image_url")
    private String primaryImageUrl;

    @CreationTimestamp
    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}

