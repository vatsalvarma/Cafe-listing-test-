package com.vasavi.cafe.dto;

import com.vasavi.cafe.entity.LeadStatus;
import lombok.Data;
import java.time.LocalDateTime;

@Data
public class LeadDTO {
    private Long id;
    private Long listingId;
    private String listingTitle;
    private Long buyerId;
    private String name;
    private String email;
    private String phone;
    private String message;
    private LeadStatus status;
    private LocalDateTime createdAt;
    public Long getListingId() { return listingId; }
}
