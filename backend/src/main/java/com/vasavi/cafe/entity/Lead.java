package com.vasavi.cafe.entity;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "leads")
@Data
public class Lead {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "listing_id", nullable = false)
    private Listing listing;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "buyer_id") // Can be null if guest, but let's make it nullable
    private User buyer;

    private String name;
    private String email;
    private String phone;
    
    @Column(columnDefinition = "TEXT")
    private String message;

    @Enumerated(EnumType.STRING)
    private LeadStatus status = LeadStatus.NEW;

    @CreationTimestamp
    private LocalDateTime createdAt;

    public void setListing(Listing listing) { this.listing = listing; }
    public void setBuyer(User buyer) { this.buyer = buyer; }
    public void setStatus(LeadStatus status) { this.status = status; }
}
